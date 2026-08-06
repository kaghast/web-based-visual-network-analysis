import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import * as d3 from 'd3';
import { NetworkNode, NetworkLink, GraphPhysicsConfig, NetworkMode } from '../types';
import { DEGREE_LEVEL_COLORS, TITLE_COLORS } from '../data/academicsData';
import { Maximize2, ZoomIn, ZoomOut, RefreshCw, Info } from 'lucide-react';

interface NetworkGraphProps {
  nodes: NetworkNode[];
  links: NetworkLink[];
  physics: GraphPhysicsConfig;
  networkMode: NetworkMode;
  selectedNode: NetworkNode | null;
  onSelectNode: (node: NetworkNode | null) => void;
}

export interface NetworkGraphHandle {
  exportPNG: () => void;
  resetZoom: () => void;
}

export const NetworkGraph = forwardRef<NetworkGraphHandle, NetworkGraphProps>(({
  nodes,
  links,
  physics,
  networkMode,
  selectedNode,
  onSelectNode,
}, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomGRef = useRef<SVGGElement>(null);

  const [hoveredNode, setHoveredNode] = useState<NetworkNode | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const [zoomTransform, setZoomTransform] = useState<d3.ZoomTransform>(d3.zoomIdentity);

  const zoomBehaviorRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);

  useImperativeHandle(ref, () => ({
    resetZoom: () => {
      if (svgRef.current && zoomBehaviorRef.current) {
        d3.select(svgRef.current)
          .transition()
          .duration(500)
          .call(zoomBehaviorRef.current.transform, d3.zoomIdentity);
      }
    },
    exportPNG: () => {
      if (!svgRef.current) return;
      const svgElement = svgRef.current;
      const serializer = new XMLSerializer();
      const svgString = serializer.serializeToString(svgElement);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const bbox = svgElement.getBoundingClientRect();
      canvas.width = bbox.width * 2;
      canvas.height = bbox.height * 2;

      const img = new Image();
      const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);

      img.onload = () => {
        if (ctx) {
          ctx.fillStyle = '#0F172A'; // Slate dark background for exported PNG
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const pngUrl = canvas.toDataURL('image/png');
          const downloadLink = document.createElement('a');
          downloadLink.href = pngUrl;
          downloadLink.download = `academic-network-${networkMode}.png`;
          document.body.appendChild(downloadLink);
          downloadLink.click();
          document.body.removeChild(downloadLink);
          URL.revokeObjectURL(url);
        }
      };
      img.src = url;
    },
  }));

  useEffect(() => {
    if (!svgRef.current || !containerRef.current || nodes.length === 0) return;

    const width = containerRef.current.clientWidth || 800;
    const height = containerRef.current.clientHeight || 600;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove(); // Clear previous render

    // Define defs (markers/filters)
    const defs = svg.append('defs');

    // Glow filter
    const filter = defs.append('filter')
      .attr('id', 'node-glow')
      .attr('x', '-20%')
      .attr('y', '-20%')
      .attr('width', '140%')
      .attr('height', '140%');
    filter.append('feGaussianBlur')
      .attr('stdDeviation', '3')
      .attr('result', 'blur');
    filter.append('feComposite')
      .attr('in', 'SourceGraphic')
      .attr('in2', 'blur')
      .attr('operator', 'over');

    // Root Group for Zooming
    const g = svg.append('g').attr('class', 'zoom-group');
    zoomGRef.current = g.node();

    // Zoom behavior
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.15, 5])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
        setZoomTransform(event.transform);
      });

    svg.call(zoom);
    zoomBehaviorRef.current = zoom;

    // Create copy of nodes/links for simulation
    const simNodes: NetworkNode[] = nodes.map(d => ({ ...d }));
    const simLinks: NetworkLink[] = links.map(d => ({
      ...d,
      source: typeof d.source === 'object' ? d.source.id : d.source,
      target: typeof d.target === 'object' ? d.target.id : d.target,
    }));

    // Force Simulation
    const simulation = d3.forceSimulation<NetworkNode>(simNodes)
      .force('link', d3.forceLink<NetworkNode, NetworkLink>(simLinks)
        .id(d => d.id)
        .distance(physics.linkDistance)
      )
      .force('charge', d3.forceManyBody().strength(physics.chargeStrength))
      .force('center', d3.forceCenter(width / 2, height / 2).strength(0.8))
      .force('collide', d3.forceCollide().radius(d => (d as NetworkNode).val + physics.collideRadius));

    // Render Links
    const linkGroup = g.append('g').attr('class', 'links');
    const link = linkGroup.selectAll<SVGLineElement, NetworkLink>('line')
      .data(simLinks)
      .enter()
      .append('line')
      .attr('stroke', d => d.color || '#64748B')
      .attr('stroke-opacity', 0.5)
      .attr('stroke-width', d => Math.max(1.5, Math.min(d.weight * 2, 6)));

    // Render Nodes
    const nodeGroup = g.append('g').attr('class', 'nodes');
    const node = nodeGroup.selectAll<SVGGElement, NetworkNode>('g')
      .data(simNodes)
      .enter()
      .append('g')
      .attr('class', 'node-group')
      .style('cursor', 'pointer')
      .call(
        d3.drag<SVGGElement, NetworkNode>()
          .on('start', (event, d) => {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on('drag', (event, d) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on('end', (event, d) => {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          })
      );

    // Node shape/circle
    node.each(function (d) {
      const el = d3.select(this);
      if (d.type === 'university') {
        // University: Polygon (Hexagon) or Circle
        el.append('polygon')
          .attr('points', () => {
            const r = d.val;
            const points = [];
            for (let i = 0; i < 6; i++) {
              const angle = (Math.PI / 3) * i;
              points.push(`${r * Math.cos(angle)},${r * Math.sin(angle)}`);
            }
            return points.join(' ');
          })
          .attr('fill', '#1E293B')
          .attr('stroke', d.color || '#38BDF8')
          .attr('stroke-width', 2.5)
          .attr('filter', 'url(#node-glow)');
      } else {
        // Academic node
        el.append('circle')
          .attr('r', d.val)
          .attr('fill', d.color || '#6366F1')
          .attr('stroke', '#0F172A')
          .attr('stroke-width', 2);
      }
    });

    // Node Initials or Icon
    node.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '0.35em')
      .attr('fill', '#FFFFFF')
      .attr('font-size', d => d.type === 'university' ? '10px' : '9px')
      .attr('font-weight', 'bold')
      .attr('pointer-events', 'none')
      .text(d => {
        if (d.type === 'university') {
          return d.name.substring(0, 3).toUpperCase();
        }
        const parts = d.name.split(' ');
        if (parts.length >= 2) {
          return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
        }
        return d.name.substring(0, 2).toUpperCase();
      });

    // Node Label Text underneath
    node.append('text')
      .attr('text-anchor', 'middle')
      .attr('y', d => d.val + 14)
      .attr('fill', '#CBD5E1')
      .attr('font-size', '10px')
      .attr('font-weight', '500')
      .attr('pointer-events', 'none')
      .text(d => {
        if (d.name.length > 20) return d.name.substring(0, 18) + '...';
        return d.name;
      });

    // Hover & Selection interactions
    node
      .on('mouseover', (event, d) => {
        setHoveredNode(d);
        setTooltipPos({ x: event.clientX, y: event.clientY });

        // Highlight connected nodes & links
        const connectedNodeIds = new Set<string>();
        connectedNodeIds.add(d.id);

        link.style('stroke-opacity', l => {
          const s = typeof l.source === 'object' ? (l.source as NetworkNode).id : l.source;
          const t = typeof l.target === 'object' ? (l.target as NetworkNode).id : l.target;
          if (s === d.id) {
            connectedNodeIds.add(t as string);
            return 1;
          }
          if (t === d.id) {
            connectedNodeIds.add(s as string);
            return 1;
          }
          return 0.08;
        }).style('stroke-width', l => {
          const s = typeof l.source === 'object' ? (l.source as NetworkNode).id : l.source;
          const t = typeof l.target === 'object' ? (l.target as NetworkNode).id : l.target;
          return s === d.id || t === d.id ? 3 : 1;
        });

        node.style('opacity', n => (connectedNodeIds.has(n.id) ? 1 : 0.2));
      })
      .on('mousemove', (event) => {
        setTooltipPos({ x: event.clientX, y: event.clientY });
      })
      .on('mouseout', () => {
        setHoveredNode(null);
        setTooltipPos(null);

        link.style('stroke-opacity', 0.5).style('stroke-width', l => Math.max(1.5, Math.min(l.weight * 2, 6)));
        node.style('opacity', 1);
      })
      .on('click', (event, d) => {
        event.stopPropagation();
        onSelectNode(d);
      });

    // Reset selection on background click
    svg.on('click', () => {
      onSelectNode(null);
    });

    // Tick update
    simulation.on('tick', () => {
      link
        .attr('x1', d => (d.source as NetworkNode).x || 0)
        .attr('y1', d => (d.source as NetworkNode).y || 0)
        .attr('x2', d => (d.target as NetworkNode).x || 0)
        .attr('y2', d => (d.target as NetworkNode).y || 0);

      node.attr('transform', d => `translate(${d.x || 0},${d.y || 0})`);
    });

    return () => {
      simulation.stop();
    };
  }, [nodes, links, physics, networkMode]);

  const handleZoomIn = () => {
    if (svgRef.current && zoomBehaviorRef.current) {
      d3.select(svgRef.current).transition().duration(300).call(zoomBehaviorRef.current.scaleBy, 1.3);
    }
  };

  const handleZoomOut = () => {
    if (svgRef.current && zoomBehaviorRef.current) {
      d3.select(svgRef.current).transition().duration(300).call(zoomBehaviorRef.current.scaleBy, 0.7);
    }
  };

  const handleReset = () => {
    if (svgRef.current && zoomBehaviorRef.current) {
      d3.select(svgRef.current).transition().duration(400).call(zoomBehaviorRef.current.transform, d3.zoomIdentity);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-full min-h-[500px] bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-inner select-none">
      {/* Network Canvas SVG */}
      <svg
        ref={svgRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        style={{ minHeight: '500px' }}
      />

      {/* Canvas Floating Overlay Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-1.5 bg-slate-900/90 backdrop-blur-md p-1.5 rounded-xl border border-slate-800 shadow-lg z-10">
        <button
          onClick={handleZoomIn}
          className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          title="Yakınlaştır (+)"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={handleZoomOut}
          className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          title="Uzaklaştır (-)"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={handleReset}
          className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors border-t border-slate-800"
          title="Görünümü Sıfırla"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* Legend Overlay Bottom-Left */}
      <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-slate-800/90 shadow-lg max-w-xs text-xs z-10 space-y-2 hidden sm:block">
        <div className="flex items-center gap-1.5 font-semibold text-slate-200 border-b border-slate-800 pb-1.5">
          <Info className="w-3.5 h-3.5 text-indigo-400" />
          Lejant / Renk Kodları
        </div>

        {networkMode === 'bipartite' && (
          <div className="space-y-1.5">
            <div className="text-[11px] text-slate-400 font-medium">Bağlantı Türleri:</div>
            {Object.entries(DEGREE_LEVEL_COLORS).map(([key, val]) => (
              <div key={key} className="flex items-center gap-2">
                <span className="w-3 h-0.5 rounded" style={{ backgroundColor: val.color }} />
                <span className="text-slate-300 text-[11px]">{val.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className="space-y-1.5 pt-1">
          <div className="text-[11px] text-slate-400 font-medium">Akademik Ünvanlar:</div>
          <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[11px]">
            {Object.entries(TITLE_COLORS).map(([title, color]) => (
              <div key={title} className="flex items-center gap-1.5 truncate">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                <span className="text-slate-300 truncate">{title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Hover Tooltip */}
      {hoveredNode && tooltipPos && (
        <div
          className="fixed z-50 pointer-events-none bg-slate-900/95 text-slate-100 border border-slate-700 p-3 rounded-xl shadow-2xl backdrop-blur-md text-xs max-w-xs space-y-1 transform -translate-x-1/2 -translate-y-full -mt-3"
          style={{ left: tooltipPos.x, top: tooltipPos.y }}
        >
          <div className="flex items-center gap-2 font-bold text-sm text-indigo-300">
            {hoveredNode.name}
          </div>

          {hoveredNode.type === 'academic' ? (
            <>
              <div className="text-slate-300 flex items-center gap-1">
                <span className="px-1.5 py-0.5 rounded text-[10px] bg-slate-800 font-semibold" style={{ color: hoveredNode.color }}>
                  {hoveredNode.title}
                </span>
                <span className="text-slate-400">| {hoveredNode.university}</span>
              </div>
              <div className="text-slate-400 text-[11px] pt-1 border-t border-slate-800 space-y-0.5">
                <div>🎓 Lisans: <span className="text-slate-200">{hoveredNode.bachelor}</span></div>
                <div>📜 YL: <span className="text-slate-200">{hoveredNode.master}</span></div>
                <div>🏛️ PhD: <span className="text-slate-200">{hoveredNode.phd}</span></div>
              </div>
            </>
          ) : (
            <div className="text-slate-300 text-[11px]">
              <div>🏛️ Üniversite Node</div>
              <div className="text-indigo-400 font-medium">
                {hoveredNode.connectionCount || 0} Bağlantılı Akademisyen
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
});

NetworkGraph.displayName = 'NetworkGraph';
