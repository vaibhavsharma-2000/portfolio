import React, { useCallback, useMemo } from 'react';
import {
    ReactFlow,
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    addEdge,
    MarkerType,
    Handle,
    Position,
    BaseEdge,
    getSmoothStepPath,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

// --- Custom Node Component ---
const CustomNode = ({ data, selected }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className={`px-6 py-4 rounded-2xl bg-surface-elevated border transition-all duration-300 shadow-elevation-md ${selected || data.isHighlight
                ? 'border-accent-border z-50'
                : 'border-border-hairline hover:border-accent-border'
                }`}
            style={{ minWidth: '220px' }}
        >
            <Handle type="target" position={Position.Top} className="!bg-accent-fill !border-none !w-2 !h-2" />

            <div className="flex flex-col gap-1">
                <span className={`text-[9px] uppercase tracking-[0.25em] font-black ${data.isHighlight ? 'text-accent-text' : 'text-text-muted'}`}>
                    {data.type || 'Standard Node'}
                </span>
                <h4 className="text-text-primary font-bold text-base leading-tight font-sans">{data.label}</h4>
                {data.details && (
                    <p className="text-text-secondary text-[11px] mt-2 leading-relaxed border-t border-border-hairline pt-2 font-medium">
                        {data.details}
                    </p>
                )}
            </div>

            <Handle type="source" position={Position.Bottom} className="!bg-accent-fill !border-none !w-2 !h-2" />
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
            <BaseEdge path={edgePath} markerEnd={markerEnd} style={{ ...style, strokeWidth: 2, strokeOpacity: 0.25 }} />
            <motion.path
                id={id}
                d={edgePath}
                fill="none"
                stroke="var(--color-accent-fill)"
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

const UserFlow = () => {
    const [nodes, , onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
    const [isInteractive, setIsInteractive] = React.useState(false);
    const prefersReducedMotion = useReducedMotion();

    const onConnect = useCallback(
        (params) => setEdges((eds) => addEdge({ ...params, type: 'animated' }, eds)),
        [setEdges]
    );

    const defaultEdgeOptions = useMemo(() => ({
        style: { stroke: 'var(--color-accent-fill)', strokeWidth: 2 },
        type: 'animated',
        markerEnd: {
            type: MarkerType.ArrowClosed,
            color: 'var(--color-accent-fill)',
            width: 20,
            height: 20,
        },
    }), []);

    return (
        <div className="w-full h-[700px] md:h-[800px] bg-canvas rounded-[2.5rem] border border-border-hairline relative group overflow-hidden shadow-elevation-md">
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
                className="transition-all duration-500"
                minZoom={0.1}
                maxZoom={1.5}
                colorMode="dark"
                panOnScroll={isInteractive}
                zoomOnScroll={isInteractive}
                panOnDrag={isInteractive}
                zoomOnPinch={isInteractive}
                elementsSelectable={isInteractive}
                nodesDraggable={isInteractive}
                edgesFocusable={false}
                preventScrolling={false}
            >
                <Background color="var(--color-border-strong)" gap={20} variant="dots" />
                <Controls className="!bg-surface-elevated !border-border-hairline fill-text-primary [&_button]:!border-border-hairline [&_button]:!w-11 [&_button]:!h-11 [&_button]:!min-w-11 [&_button]:!min-h-11 !shadow-none" />
                <MiniMap
                    nodeColor="var(--color-surface-hover)"
                    maskColor="rgba(10, 10, 10, 0.8)"
                    className="!bg-surface-elevated !border-border-hairline rounded-xl border !shadow-none"
                    zoomable
                    pannable
                />
            </ReactFlow>

            {/* Interaction Overlay */}
            <AnimatePresence>
                {!isInteractive && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 flex items-center justify-center bg-canvas/70 backdrop-blur-sm pointer-events-auto"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-surface-elevated p-8 rounded-3xl border border-border-strong shadow-elevation-lg text-center max-w-sm mx-4"
                        >
                            <div className="w-16 h-16 bg-accent-surface rounded-full flex items-center justify-center mx-auto mb-6">
                                <motion.span
                                    animate={prefersReducedMotion ? { scale: 1 } : { scale: [1, 1.2, 1] }}
                                    transition={prefersReducedMotion ? { duration: 0 } : { repeat: Infinity, duration: 2 }}
                                    className="text-2xl"
                                    aria-hidden="true"
                                >
                                    🖱️
                                </motion.span>
                            </div>
                            <h4 className="text-text-primary font-serif text-2xl mb-2">Explore the Flow</h4>
                            <p className="text-text-secondary text-sm mb-8 leading-relaxed">
                                Click below to enable interactive panning and zooming for the Information Architecture.
                            </p>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setIsInteractive(true)}
                                className="w-full py-4 bg-accent-fill hover:bg-accent-fill-hover text-accent-on-fill font-bold uppercase tracking-widest text-xs rounded-full shadow-elevation-md transition-colors"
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
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        onClick={() => setIsInteractive(false)}
                        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50 min-h-11 px-6 py-3 bg-surface-elevated backdrop-blur-md border border-border-strong text-text-primary text-[10px] font-bold uppercase tracking-[0.2em] rounded-full hover:bg-surface-hover shadow-elevation-sm transition-colors"
                    >
                        Lock Scroll Focus
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Overlay Info Header */}
            <div className={`absolute top-8 left-8 p-6 bg-surface/90 backdrop-blur-xl rounded-2xl border border-border-hairline pointer-events-none z-10 hidden md:block transition-opacity duration-500 ${isInteractive ? 'opacity-100' : 'opacity-0'}`}>
                <h4 className="text-text-primary font-bold text-sm uppercase tracking-widest mb-1">BrewQuest User Flow</h4>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent-fill animate-pulse" />
                    <p className="text-text-secondary text-[10px] uppercase tracking-widest leading-none">Interactive Panning & Zooming</p>
                </div>
            </div>
        </div>
    );
};

export default UserFlow;
