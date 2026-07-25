import React, { useRef, useState, useEffect } from 'react';
import { 
  Network, 
  Database, 
  Server, 
  Layers, 
  Zap, 
  Square, 
  Circle, 
  ArrowRight, 
  Type as TypeIcon, 
  Pencil, 
  Eraser, 
  RotateCcw, 
  Trash2, 
  Camera, 
  Sparkles 
} from 'lucide-react';

interface WhiteboardCanvasProps {
  onCanvasSnapshot?: (jpegBase64: string) => void;
}

type ToolType = 'service' | 'database' | 'queue' | 'gateway' | 'cache' | 'arrow' | 'text' | 'pen' | 'eraser';

interface CanvasElement {
  id: string;
  type: ToolType;
  x: number;
  y: number;
  width?: number;
  height?: number;
  text?: string;
  color: string;
  points?: { x: number; y: number }[];
}

export const WhiteboardCanvas: React.FC<WhiteboardCanvasProps> = ({ onCanvasSnapshot }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedTool, setSelectedTool] = useState<ToolType>('service');
  const [elements, setElements] = useState<CanvasElement[]>([]);
  const [selectedColor, setSelectedColor] = useState<string>('#6366f1');
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [currentPath, setCurrentPath] = useState<{ x: number; y: number }[]>([]);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);

  // Redraw canvas on elements change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear background
    ctx.fillStyle = '#090d16'; // Dark slate
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid dots
    ctx.fillStyle = '#1e293b';
    for (let x = 20; x < canvas.width; x += 30) {
      for (let y = 20; y < canvas.height; y += 30) {
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }

    // Render elements
    elements.forEach((el) => {
      ctx.strokeStyle = el.color;
      ctx.fillStyle = el.color;
      ctx.lineWidth = 2;

      if (el.type === 'pen' && el.points && el.points.length > 0) {
        ctx.beginPath();
        ctx.moveTo(el.points[0].x, el.points[0].y);
        el.points.forEach((pt) => ctx.lineTo(pt.x, pt.y));
        ctx.stroke();
      } else if (el.type === 'service') {
        // Microservice Box
        ctx.fillStyle = '#1e1b4b'; // Dark indigo fill
        ctx.fillRect(el.x, el.y, el.width || 120, el.height || 60);
        ctx.strokeRect(el.x, el.y, el.width || 120, el.height || 60);

        ctx.fillStyle = '#e0e7ff';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(el.text || 'Microservice', el.x + 15, el.y + 35);
      } else if (el.type === 'database') {
        // Database Cylinder Icon
        const w = el.width || 100;
        const h = el.height || 70;
        ctx.fillStyle = '#14532d'; // Dark green
        ctx.fillRect(el.x, el.y, w, h);
        ctx.strokeRect(el.x, el.y, w, h);

        ctx.fillStyle = '#dcfce7';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(el.text || 'Database', el.x + 15, el.y + 40);
      } else if (el.type === 'queue') {
        // Message Queue
        const w = el.width || 140;
        const h = el.height || 45;
        ctx.fillStyle = '#701a75'; // Dark purple
        ctx.fillRect(el.x, el.y, w, h);
        ctx.strokeRect(el.x, el.y, w, h);

        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(el.text || 'Kafka / Queue', el.x + 15, el.y + 28);
      } else if (el.type === 'cache') {
        // Redis Cache
        const w = el.width || 110;
        const h = el.height || 50;
        ctx.fillStyle = '#7f1d1d'; // Dark red
        ctx.fillRect(el.x, el.y, w, h);
        ctx.strokeRect(el.x, el.y, w, h);

        ctx.fillStyle = '#fecaca';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(el.text || 'Redis Cache', el.x + 15, el.y + 30);
      } else if (el.type === 'gateway') {
        // API Gateway / Load Balancer
        const w = el.width || 130;
        const h = el.height || 55;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(el.x, el.y, w, h);
        ctx.strokeRect(el.x, el.y, w, h);

        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(el.text || 'API Gateway', el.x + 15, el.y + 32);
      } else if (el.type === 'arrow' && el.points && el.points.length >= 2) {
        // Arrow Connector
        const start = el.points[0];
        const end = el.points[1];
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();

        // Arrow head
        const angle = Math.atan2(end.y - start.y, end.x - start.x);
        ctx.beginPath();
        ctx.moveTo(end.x, end.y);
        ctx.lineTo(end.x - 12 * Math.cos(angle - Math.PI / 6), end.y - 12 * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(end.x - 12 * Math.cos(angle + Math.PI / 6), end.y - 12 * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fill();
      } else if (el.type === 'text') {
        ctx.fillStyle = el.color;
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText(el.text || 'Label', el.x, el.y);
      }
    });

    // Current path being drawn
    if (isDrawing && currentPath.length > 1) {
      ctx.strokeStyle = selectedColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(currentPath[0].x, currentPath[0].y);
      currentPath.forEach((pt) => ctx.lineTo(pt.x, pt.y));
      ctx.stroke();
    }
  }, [elements, currentPath, isDrawing, selectedColor]);

  // Handle Mouse Canvas Interactions
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setIsDrawing(true);
    setDragStart({ x, y });

    if (selectedTool === 'pen') {
      setCurrentPath([{ x, y }]);
    } else if (['service', 'database', 'queue', 'cache', 'gateway'].includes(selectedTool)) {
      const labelText = prompt('Enter component title/name:', selectedTool.toUpperCase()) || selectedTool.toUpperCase();
      const newEl: CanvasElement = {
        id: Date.now().toString(),
        type: selectedTool,
        x,
        y,
        color: selectedColor,
        text: labelText
      };
      setElements((prev) => [...prev, newEl]);
      setIsDrawing(false);
    } else if (selectedTool === 'text') {
      const labelText = prompt('Enter label text:') || 'Component';
      const newEl: CanvasElement = {
        id: Date.now().toString(),
        type: 'text',
        x,
        y,
        color: selectedColor,
        text: labelText
      };
      setElements((prev) => [...prev, newEl]);
      setIsDrawing(false);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (selectedTool === 'pen') {
      setCurrentPath((prev) => [...prev, { x, y }]);
    }
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (selectedTool === 'pen' && currentPath.length > 0) {
      setElements((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type: 'pen',
          x: currentPath[0].x,
          y: currentPath[0].y,
          color: selectedColor,
          points: currentPath
        }
      ]);
    } else if (selectedTool === 'arrow' && dragStart) {
      setElements((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type: 'arrow',
          x: dragStart.x,
          y: dragStart.y,
          color: selectedColor,
          points: [dragStart, { x, y }]
        }
      ]);
    }

    setIsDrawing(false);
    setCurrentPath([]);
    setDragStart(null);
  };

  const handleUndo = () => {
    setElements((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    if (confirm('Clear the entire architecture diagram canvas?')) {
      setElements([]);
    }
  };

  const handleCaptureSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
    const base64 = dataUrl.replace(/^data:image\/jpeg;base64,/, '');
    if (onCanvasSnapshot) {
      onCanvasSnapshot(base64);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
      {/* Top Diagramming Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-slate-950 border-b border-slate-800 text-xs">
        {/* Architecture Components Palette */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setSelectedTool('service')}
            className={`p-1.5 rounded flex items-center gap-1 font-medium transition-colors ${
              selectedTool === 'service' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
            }`}
            title="Add Microservice"
          >
            <Server className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Service</span>
          </button>

          <button
            onClick={() => setSelectedTool('database')}
            className={`p-1.5 rounded flex items-center gap-1 font-medium transition-colors ${
              selectedTool === 'database' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
            }`}
            title="Add Database"
          >
            <Database className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Database</span>
          </button>

          <button
            onClick={() => setSelectedTool('queue')}
            className={`p-1.5 rounded flex items-center gap-1 font-medium transition-colors ${
              selectedTool === 'queue' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
            }`}
            title="Add Queue / Kafka"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Queue</span>
          </button>

          <button
            onClick={() => setSelectedTool('cache')}
            className={`p-1.5 rounded flex items-center gap-1 font-medium transition-colors ${
              selectedTool === 'cache' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
            }`}
            title="Add Redis Cache"
          >
            <Zap className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Cache</span>
          </button>

          <button
            onClick={() => setSelectedTool('gateway')}
            className={`p-1.5 rounded flex items-center gap-1 font-medium transition-colors ${
              selectedTool === 'gateway' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
            }`}
            title="Add API Gateway"
          >
            <Network className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Gateway</span>
          </button>

          <div className="h-4 w-[1px] bg-slate-800 mx-1" />

          {/* Drawing Tools */}
          <button
            onClick={() => setSelectedTool('arrow')}
            className={`p-1.5 rounded transition-colors ${
              selectedTool === 'arrow' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
            }`}
            title="Connect Arrow"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setSelectedTool('text')}
            className={`p-1.5 rounded transition-colors ${
              selectedTool === 'text' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
            }`}
            title="Text Label"
          >
            <TypeIcon className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setSelectedTool('pen')}
            className={`p-1.5 rounded transition-colors ${
              selectedTool === 'pen' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
            }`}
            title="Freehand Pen"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Color Picker & Actions */}
        <div className="flex items-center gap-2">
          {/* Palette Colors */}
          <div className="flex items-center gap-1">
            {['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#ec4899', '#ffffff'].map((c) => (
              <button
                key={c}
                onClick={() => setSelectedColor(c)}
                className={`w-4 h-4 rounded-full border border-slate-700 ${
                  selectedColor === c ? 'ring-2 ring-white scale-110' : ''
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>

          <div className="h-4 w-[1px] bg-slate-800" />

          <button
            onClick={handleUndo}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            title="Undo"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleClear}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            title="Clear Canvas"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleCaptureSnapshot}
            className="px-2.5 py-1 rounded bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 font-semibold text-xs flex items-center gap-1 border border-indigo-500/30"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Send to AI</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Canvas */}
      <div className="flex-1 bg-slate-950 relative overflow-hidden flex items-center justify-center">
        <canvas
          ref={canvasRef}
          width={1280}
          height={800}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          className="w-full h-full cursor-crosshair touch-none"
        />

        {/* Floating Instruction Overlay */}
        {elements.length === 0 && (
          <div className="absolute top-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-slate-900/90 border border-slate-800 text-xs text-slate-400 flex items-center gap-2 shadow-lg backdrop-blur pointer-events-none">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Click any component tool above then click on canvas to place architecture nodes!</span>
          </div>
        )}
      </div>
    </div>
  );
};
