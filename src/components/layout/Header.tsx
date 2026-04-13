import { Search, Menu, Bell, User, Wallet } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/src/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/src/components/ui/sheet";
import { useState } from "react";
import { useWallet } from "@/src/context/WalletContext";

const categories = [
  { name: "الرئيسية", href: "/" },
  { name: "سياسة", href: "/category/politics" },
  { name: "اقتصاد", href: "/category/economy" },
  { name: "رياضة", href: "/category/sports" },
  { name: "تكنولوجيا", href: "/category/tech" },
  { name: "ثقافة", href: "/category/culture" },
];

export function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { balance } = useWallet();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  {categories.map((cat) => (
                    <a
                      key={cat.name}
                      href={cat.href}
                      className="text-lg font-medium hover:text-primary transition-colors"
                    >
                      {cat.name}
                    </a>
                  ))}
                  <a href="/dashboard" className="text-lg font-bold text-primary">محفظتي</a>
                </nav>
              </SheetContent>
            </Sheet>

            <a href="/" className="flex items-center space-x-2 space-x-reverse">
              <span className="text-2xl font-black tracking-tighter text-primary">أخبار اليوم</span>
            </a>

            <NavigationMenu className="hidden md:flex">
              <NavigationMenuList>
                {categories.map((cat) => (
                  <NavigationMenuItem key={cat.name}>
                    <NavigationMenuLink
                      href={cat.href}
                      className={navigationMenuTriggerStyle()}
                    >
                      {cat.name}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="flex items-center gap-2">
            <a href="/dashboard" className="hidden sm:flex items-center gap-2 bg-green-500/10 text-green-600 px-3 py-1.5 rounded-full border border-green-500/20 hover:bg-green-500/20 transition-colors">
              <Wallet className="h-4 w-4" />
              <span className="text-xs font-black">${balance}</span>
            </a>

            <div className="hidden lg:flex relative w-64">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="ابحث عن أخبار..."
                className="pr-10 bg-muted/50 border-none focus-visible:ring-1"
              />
            </div>
            
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Search className="h-5 w-5" />
            </Button>
            
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            
            <div className="hidden sm:flex items-center gap-2">
              <Button variant="ghost" className="gap-2 rounded-full">
                <User className="h-4 w-4" />
                <span>تسجيل الدخول</span>
              </Button>
              <Button className="gap-2 rounded-full px-6">
                <span>إنشاء حساب</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
