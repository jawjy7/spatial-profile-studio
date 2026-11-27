import dynamic from "next/dynamic";
const SpatialWorkspace = dynamic(() => import("@/components/SpatialWorkspace"), { ssr: false, loading: () => <main style={{ padding: 40 }}>Loading…</main> });
export default function Home() { return <SpatialWorkspace />; }
