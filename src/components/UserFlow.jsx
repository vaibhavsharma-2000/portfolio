import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
    ReactFlow,
    ReactFlowProvider,
    Background,
    Controls,
    ControlButton,
    Panel,
    MiniMap,
    useNodesState,
    useEdgesState,
    useReactFlow,
    addEdge,
    MarkerType,
    Handle,
    Position,
    BaseEdge,
    getSmoothStepPath,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

// --- Custom Node Component ---
const CustomNode = ({ data, selected }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className={`px-6 py-4 rounded-2xl bg-[#1B1B1B] border transition-all duration-300 shadow-xl ${selected || data.isHighlight
                ? 'border-[#FFC107] shadow-[#FFC107]/20 z-50'
                : 'border-white/10 hover:border-[#FFC107]/70'
                }`}
            style={{ minWidth: '220px' }}
        >
            <Handle type="target" position={Position.Top} className="!bg-[#FFC107] !border-none !w-2 !h-2" />

            <div className="flex flex-col gap-1">
                <span className={`text-[9px] uppercase tracking-[0.25em] font-black ${data.isHighlight ? 'text-[#FFC107]' : 'text-white/30'}`}>
                    {data.type || 'Standard Node'}
                </span>
                <h4 className="text-white font-bold text-base leading-tight font-sans">{data.label}</h4>
                {data.details && (
                    <p className="text-white/40 text-[11px] mt-2 leading-relaxed border-t border-white/5 pt-2 font-medium">
                        {data.details}
                    </p>
                )}
            </div>

            <Handle type="source" position={Position.Bottom} className="!bg-[#FFC107] !border-none !w-2 !h-2" />
        </motion.div>
    );
};

// --- Custom Animated Edge ---
const AnimatedSVGEdge = ({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    style = {},
    markerEnd,
}) => {
    const [edgePath] = getSmoothStepPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition,
    });

    return (
        <>
            <BaseEdge path={edgePath} markerEnd={markerEnd} style={{ ...style, strokeWidth: 2, strokeOpacity: 0.2 }} />
            <motion.path
                id={id}
                d={edgePath}
                fill="none"
                stroke="#FFC107"
                strokeWidth={2}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
            />
        </>
    );
};

const nodeTypes = {
    custom: CustomNode,
};

const edgeTypes = {
    animated: AnimatedSVGEdge,
};

// --- Initial Data ---
const initialNodes = [
    {
        id: 'start',
        type: 'custom',
        position: { x: 400, y: 0 },
        data: { label: 'Registration / Signup', type: 'Phase: Entry', details: 'Checking legal age compliance' },
    },
    {
        id: 'onboarding',
        type: 'custom',
        position: { x: 400, y: 150 },
        data: { label: 'Onboarding', type: 'Phase: Guide', details: 'Walkthrough (Features, Location), Homebrewing Consent' },
    },
    {
        id: 'homepage',
        type: 'custom',
        position: { x: 400, y: 320 },
        data: { label: 'Homepage', type: 'Central Hub', isHighlight: true, details: 'The core navigation axis for all features' },
    },

    // Branch A: Discover
    {
        id: 'discover',
        type: 'custom',
        position: { x: -200, y: 550 },
        data: { label: 'Discover', type: 'Branch A', details: 'Search Brewery & Search Beer' },
    },
    {
        id: 'discover-breweries',
        type: 'custom',
        position: { x: -350, y: 700 },
        data: { label: 'Breweries', type: 'Explore', details: 'Search, Region, Distance, Speciality' },
    },
    {
        id: 'discover-beer',
        type: 'custom',
        position: { x: -50, y: 700 },
        data: { label: 'Beer', type: 'Explore', details: 'Style, Ingredients, ABV, IBU, Flavor filters' },
    },
    {
        id: 'discover-action',
        type: 'custom',
        position: { x: -200, y: 850 },
        data: { label: 'Action Selected', type: 'Post-Selection', details: 'Find beer, History, Specialty, Price' },
    },

    // Branch B: Recipes
    {
        id: 'recipes',
        type: 'custom',
        position: { x: 100, y: 550 },
        data: { label: 'Recipes', type: 'Branch B', details: 'Beginner/Admin levels, Brewmaster tags, Social Sharing/Saving' },
    },

    // Branch C: Events
    {
        id: 'events',
        type: 'custom',
        position: { x: 400, y: 550 },
        data: { label: 'Events', type: 'Branch C', details: 'Location alerts, Time/Date, Anonymous discussions' },
    },

    // Branch D: Profile
    {
        id: 'profile',
        type: 'custom',
        position: { x: 700, y: 550 },
        data: { label: 'Profile', type: 'Branch D', details: 'User Details, Saved Recipes, Friends, Notifications' },
    },

    // Branch E: Community
    {
        id: 'community',
        type: 'custom',
        position: { x: 1000, y: 550 },
        data: { label: 'Community', type: 'Branch E', details: 'Post creation, Categorized search, Like/Dislike interactions' },
    },
];

const initialEdges = [
    { id: 'e-start-onboarding', source: 'start', target: 'onboarding', type: 'animated' },
    { id: 'e-onboarding-home', source: 'onboarding', target: 'homepage', type: 'animated' },

    // Hub connections
    { id: 'e-home-discover', source: 'homepage', target: 'discover', type: 'animated' },
    { id: 'e-home-recipes', source: 'homepage', target: 'recipes', type: 'animated' },
    { id: 'e-home-events', source: 'homepage', target: 'events', type: 'animated' },
    { id: 'e-home-profile', source: 'homepage', target: 'profile', type: 'animated' },
    { id: 'e-home-community', source: 'homepage', target: 'community', type: 'animated' },

    // Discover branches
    { id: 'e-disc-brew', source: 'discover', target: 'discover-breweries', type: 'animated' },
    { id: 'e-disc-beer', source: 'discover', target: 'discover-beer', type: 'animated' },
    { id: 'e-brew-action', source: 'discover-breweries', target: 'discover-action', type: 'animated' },
    { id: 'e-beer-action', source: 'discover-beer', target: 'discover-action', type: 'animated' },
];

const PAN_STEP = 120;

const UserFlowCanvas = () => {
    const [nodes, , onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
    const [isInteractive, setIsInteractive] = useState(false);
    const prefersReducedMotion = useReducedMotion();
    const { getViewport, setViewport } = useReactFlow();

    const enableButtonRef = useRef(null);
    const lockButtonRef = useRef(null);
    const hasToggledRef = useRef(false);

    const handleEnableInteraction = useCallback(() => {
        hasToggledRef.current = true;
        setIsInteractive(true);
    }, []);

    const handleLockInteraction = useCallback(() => {
        hasToggledRef.current = true;
        setIsInteractive(false);
    }, []);

    useEffect(() => {
        if (!hasToggledRef.current) return;
        const frameId = requestAnimationFrame(() => {
            const target = isInteractive ? lockButtonRef.current : enableButtonRef.current;
            target?.focus();
        });
        return () => cancelAnimationFrame(frameId);
    }, [isInteractive]);

    const panViewport = useCallback(
        (dx, dy) => {
            const { x, y, zoom } = getViewport();
            setViewport(
                { x: x + dx, y: y + dy, zoom },
                { duration: prefersReducedMotion ? 0 : 200 }
            );
        },
        [getViewport, setViewport, prefersReducedMotion]
    );

    const handleKeyDown = useCallback(
        (event) => {
            if (!isInteractive) return;

            switch (event.key) {
                case 'Escape':
                    event.preventDefault();
                    handleLockInteraction();
                    break;
                case 'ArrowUp':
                    event.preventDefault();
                    panViewport(0, PAN_STEP);
                    break;
                case 'ArrowDown':
                    event.preventDefault();
                    panViewport(0, -PAN_STEP);
                    break;
                case 'ArrowLeft':
                    event.preventDefault();
                    panViewport(PAN_STEP, 0);
                    break;
                case 'ArrowRight':
                    event.preventDefault();
                    panViewport(-PAN_STEP, 0);
                    break;
                default:
                    break;
            }
        },
        [isInteractive, handleLockInteraction, panViewport]
    );

    const onConnect = useCallback(
        (params) => setEdges((eds) => addEdge({ ...params, type: 'animated' }, eds)),
        [setEdges]
    );

    const defaultEdgeOptions = useMemo(() => ({
        style: { stroke: '#FFC107', strokeWidth: 2 },
        type: 'animated',
        markerEnd: {
            type: MarkerType.ArrowClosed,
            color: '#FFC107',
            width: 20,
            height: 20,
        },
    }), []);

    const fitViewOptions = useMemo(() => ({
        minZoom: 0.25,
        padding: 0.15,
    }), []);

    return (
        <div
            onKeyDown={handleKeyDown}
            className="w-full h-[700px] md:h-[800px] bg-[#0d0d0d] rounded-[2.5rem] border border-white/5 relative group overflow-hidden shadow-inner"
        >
            <div
                className="w-full h-full"
                inert={!isInteractive}
                aria-hidden={!isInteractive}
                tabIndex={-1}
            >
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    nodeTypes={nodeTypes}
                    edgeTypes={edgeTypes}
                    defaultEdgeOptions={defaultEdgeOptions}
                    fitView
                    fitViewOptions={fitViewOptions}
                    className="transition-all duration-500"
                    minZoom={0.25}
                    maxZoom={1.5}
                    colorMode="dark"
                    panOnScroll={isInteractive}
                    zoomOnScroll={isInteractive}
                    panOnDrag={isInteractive}
                    zoomOnPinch={isInteractive}
                    elementsSelectable={isInteractive}
                    nodesFocusable={isInteractive}
                    nodesDraggable={false}
                    edgesFocusable={false}
                    preventScrolling={false}
                >
                    <Background color="#1a1a1a" gap={20} variant="dots" />
                    <Controls className="!bg-[#1B1B1B] !border-white/10 fill-white [&_button]:!border-white/5 [&_button]:!w-11 [&_button]:!h-11 [&_button]:!min-w-11 [&_button]:!min-h-11 !shadow-none" />
                    <Panel
                        position="bottom-left"
                        className="!left-[58px] !bg-transparent !border-none !shadow-none"
                    >
                        <div
                            role="group"
                            aria-label="Pan diagram"
                            className="grid grid-cols-3 gap-1"
                        >
                            <ControlButton
                                onClick={() => panViewport(0, PAN_STEP)}
                                aria-label="Pan up"
                                title="Pan up"
                                className="col-start-2 row-start-1 !w-11 !h-11 !min-w-11 !min-h-11 !bg-[#1B1B1B] !text-white !border !border-white/10 !rounded-lg hover:!bg-[#2a2a2a] hover:!border-white/25 transition-colors"
                            >
                                <ArrowUp className="w-4 h-4 !max-w-4 !max-h-4 !fill-none" aria-hidden="true" />
                            </ControlButton>
                            <ControlButton
                                onClick={() => panViewport(PAN_STEP, 0)}
                                aria-label="Pan left"
                                title="Pan left"
                                className="col-start-1 row-start-2 !w-11 !h-11 !min-w-11 !min-h-11 !bg-[#1B1B1B] !text-white !border !border-white/10 !rounded-lg hover:!bg-[#2a2a2a] hover:!border-white/25 transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4 !max-w-4 !max-h-4 !fill-none" aria-hidden="true" />
                            </ControlButton>
                            <ControlButton
                                onClick={() => panViewport(-PAN_STEP, 0)}
                                aria-label="Pan right"
                                title="Pan right"
                                className="col-start-3 row-start-2 !w-11 !h-11 !min-w-11 !min-h-11 !bg-[#1B1B1B] !text-white !border !border-white/10 !rounded-lg hover:!bg-[#2a2a2a] hover:!border-white/25 transition-colors"
                            >
                                <ArrowRight className="w-4 h-4 !max-w-4 !max-h-4 !fill-none" aria-hidden="true" />
                            </ControlButton>
                            <ControlButton
                                onClick={() => panViewport(0, -PAN_STEP)}
                                aria-label="Pan down"
                                title="Pan down"
                                className="col-start-2 row-start-3 !w-11 !h-11 !min-w-11 !min-h-11 !bg-[#1B1B1B] !text-white !border !border-white/10 !rounded-lg hover:!bg-[#2a2a2a] hover:!border-white/25 transition-colors"
                            >
                                <ArrowDown className="w-4 h-4 !max-w-4 !max-h-4 !fill-none" aria-hidden="true" />
                            </ControlButton>
                        </div>
                    </Panel>
                    <MiniMap
                        nodeColor="#333"
                        maskColor="rgba(0, 0, 0, 0.8)"
                        className="!bg-[#1B1B1B] !border-white/5 rounded-xl border !shadow-none hidden sm:block"
                        zoomable
                        pannable
                    />
                </ReactFlow>
            </div>

            {/* Interaction Overlay */}
            <AnimatePresence>
                {!isInteractive && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm pointer-events-auto"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-[#1B1B1B] p-8 rounded-3xl border border-white/10 shadow-2xl text-center max-w-sm mx-4"
                        >
                            <div className="w-16 h-16 bg-[#FFC107]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                <motion.span
                                    animate={prefersReducedMotion ? { scale: 1 } : { scale: [1, 1.2, 1] }}
                                    transition={prefersReducedMotion ? { duration: 0 } : { repeat: Infinity, duration: 2 }}
                                    className="text-2xl"
                                    aria-hidden="true"
                                >
                                    🖱️
                                </motion.span>
                            </div>
                            <h4 className="text-white font-serif text-2xl mb-2">Explore the Flow</h4>
                            <p className="text-white/40 text-sm mb-8 leading-relaxed">
                                Click below to enable interactive panning and zooming for the Information Architecture.
                            </p>
                            <motion.button
                                ref={enableButtonRef}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleEnableInteraction}
                                className="w-full py-4 bg-[#FFC107] text-black font-bold uppercase tracking-widest text-xs rounded-full shadow-[0_10px_20px_rgba(255,193,7,0.2)] hover:shadow-[0_15px_30px_rgba(255,193,7,0.3)] transition-shadow"
                            >
                                Enable Interaction
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Deactivate Button (Visible only when interactive) */}
            <AnimatePresence>
                {isInteractive && (
                    <motion.button
                        ref={lockButtonRef}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        onClick={handleLockInteraction}
                        className="absolute top-4 md:top-auto md:bottom-10 left-1/2 -translate-x-1/2 z-50 min-h-11 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/10 text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-full hover:bg-white/20 transition-colors focus-visible:outline-2 focus-visible:outline-[#FFC107] focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-[#FFC107]/40 whitespace-nowrap"
                    >
                        Lock Scroll Focus
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Overlay Info Header */}
            <div className={`absolute top-8 left-8 p-6 bg-black/60 backdrop-blur-xl rounded-2xl border border-white/10 pointer-events-none z-10 hidden md:block transition-opacity duration-500 ${isInteractive ? 'opacity-100' : 'opacity-0'}`}>
                <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-1">BrewQuest User Flow</h4>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FFC107] animate-pulse" />
                    <p className="text-white/40 text-[10px] uppercase tracking-widest leading-none">Interactive Panning & Zooming</p>
                </div>
            </div>
        </div>
    );
};

const UserFlow = () => (
    <ReactFlowProvider>
        <UserFlowCanvas />
    </ReactFlowProvider>
);

export default UserFlow;
