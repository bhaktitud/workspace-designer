import { WorkspaceCanvas } from "@/components/WorkspaceCanvas";
import { ProductSidebar } from "@/components/ProductSidebar";
import { SummaryModal } from "@/components/SummaryModal";

export default function Home() {
  return (
    <main className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* Canvas Area */}
      <div className="flex-1 relative">
        <WorkspaceCanvas />
        <SummaryModal />
      </div>

      {/* Sidebar Area */}
      <div className="w-[400px] bg-white shadow-2xl z-10 flex flex-col border-l border-gray-100">
        <div className="p-6 border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-20">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              M
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">monis.rent</h1>
          </div>
          <p className="text-sm text-gray-500 font-medium">Workspace Designer</p>
        </div>
        <ProductSidebar />
      </div>
    </main>
  );
}
