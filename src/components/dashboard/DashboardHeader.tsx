import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface DashboardHeaderProps {
  title: string;
  subtitle: string;
}

export default function DashboardHeader({
  title,
  subtitle,
}: DashboardHeaderProps) {
  return (
    <header className="flex flex-col gap-6 border-b bg-white px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h1 className="text-3xl font-bold">{title}</h1>

        <p className="text-muted-foreground">{subtitle}</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

          <Input placeholder="Search..." className="w-[260px] pl-10" />
        </div>

        <button className="rounded-xl border p-3 transition hover:bg-purple-50">
          <Bell className="h-5 w-5" />
        </button>

        <Avatar>
          <AvatarFallback>PV</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
