import { TopNav } from './TopNav';
import { Sidebar } from './Sidebar';
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopNav />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 min-w-0 px-4 py-3">{children}</main>
      </div>
    </>
  );
}
