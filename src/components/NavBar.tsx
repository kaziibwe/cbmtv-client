'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from './ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Menu, Search } from 'lucide-react';

export const NavBar = () => {
  const links = [
    { href: '/', label: 'CBM Stream Bird' },
    { href: '/channels', label: 'CBM Channel Box' },
    { href: '/programs', label: 'CBM Trends' },
  ];

  return (
    <>
      <header className="w-screen px-4 sm:px-10 flex items-center justify-between py-5 sticky top-0 bg-background z-50">
        <div className="flex items-center space-x-12">
          <Image
            src="/images/CBM TV Yellow Logo.png"
            width={500}
            height={500}
            className="h-14 w-auto"
            alt="CMB TV Logo"
          />
          <nav className="hidden md:flex space-x-6 items-center text-sm">
            {links.map((link, index) => (
              <Link key={index} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden md:block relative flex-grow max-w-lg mx-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/30" />
          <Input
            className="w-full bg-transparent border-none bg-white/5 rounded-lg h-12 pl-14 pr-4 py-2 text-white placeholder:text-white/40"
            placeholder="Search for movies, shows, and more..."
          />
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex space-x-4 justify-end">
            <Sheet>
              <SheetTrigger asChild>
                <Button className="rounded-lg border border-white/20 h-12 py-6 min-w-32 capitalize bg-transparent text-white">
                  Sign in
                </Button>
              </SheetTrigger>
              <SheetContent side="top-center" className="top-1/2 left-1/2 -translate-1/2 h-fit p-5 pb-14 rounded-xl shadow-[0_0_0_100vw_rgba(0,0,0,0.6)] bg-white px-14">
                <SheetHeader className="px-0">
                  <SheetTitle className="text-black text-2xl">Sign In</SheetTitle>
                  <SheetDescription>
                    Enter your credentials to access your account.
                  </SheetDescription>
                </SheetHeader>
                <div className="grid gap-4 py-4">
                  <div className="flex-col flex space-y-2">
                    <Label htmlFor="email" className="text-right text-black/50">Email</Label>
                    <Input id="email" type="email" className="col-span-3 h-12 text-white border-black/20 shadow-none" />
                  </div>
                  <div className="flex-col flex space-y-2">
                    <Label htmlFor="password" className="text-right text-black/50">Password</Label>
                    <Input id="password" type="password" className="col-span-3 h-12 text-white border-black/20 shadow-none" />
                  </div>
                </div>
                <Button type="submit" className="w-full h-14 hover:bg-chart-4 text-md hover:text-black cursor-pointer">Sign In</Button>
              </SheetContent>
            </Sheet>

            <Sheet>
              <SheetTrigger asChild>
                <Button className="rounded-lg bg-gradient-to-tr to-chart-5 from-chart-4 h-12 py-6 min-w-32 text-black capitalize">
                  Subscribe
                </Button>
              </SheetTrigger>
              <SheetContent side="top-center" className="top-1/2 left-1/2 -translate-1/2 h-fit p-5 pb-14 rounded-xl shadow-[0_0_0_100vw_rgba(0,0,0,0.6)] bg-white px-14">
                <SheetHeader className="px-0">
                  <SheetTitle className="text-black text-2xl">Subscribe</SheetTitle>
                  <SheetDescription>Enter your credentials to access your account.</SheetDescription>
                </SheetHeader>
                <form className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex-col flex space-y-2">
                      <Label htmlFor="given-name" className="text-black/50">Given Name</Label>
                      <Input id="given-name" placeholder="Given Name" required className="h-12 text-white border-black/20 shadow-none" />
                    </div>
                    <div className="flex-col flex space-y-2">
                      <Label htmlFor="surname" className="text-black/50">Surname</Label>
                      <Input id="surname" placeholder="Surname" required className="h-12 text-white border-black/20 shadow-none" />
                    </div>
                  </div>

                  <div className="flex-col flex space-y-2">
                    <Label htmlFor="tel" className="text-black/50">Mobile Phone Number</Label>
                    <div className="flex items-center">
                      <span className="inline-flex items-center px-3 h-12 rounded-l-md border border-r-0 border-black/20 bg-gray-50 text-gray-500 text-sm">🇺🇬 +256</span>
                      <Input id="tel" type="tel" placeholder="771 234567" required className="h-12 rounded-l-none text-white border-black/20 shadow-none" />
                    </div>
                  </div>

                  <div className="flex-col flex space-y-2">
                    <Label htmlFor="email-subscribe" className="text-black/50">Email</Label>
                    <Input id="email-subscribe" type="email" placeholder="Email" required className="h-12 text-white border-black/20 shadow-none" />
                  </div>

                  <div className="flex-col flex space-y-2">
                    <Label htmlFor="password-subscribe" className="text-black/50">Password</Label>
                    <Input id="password-subscribe" type="password" placeholder="Password" required className="h-12 text-white border-black/20 shadow-none" />
                  </div>

                  <div className="flex-col flex space-y-2">
                    <Label htmlFor="password-confirm" className="text-black/50">Re-enter Your Password</Label>
                    <Input id="password-confirm" type="password" placeholder="Re-enter Your Password" required className="h-12 text-white border-black/20 shadow-none" />
                  </div>
                  <p className="terms-text text-xs col-span-2">By creating an account, I agree to the{" "}<a href="#">Terms and Conditions</a> and{" "}<a href="#">Privacy Policy</a>.</p>
                  <Button type="submit" className="w-full h-14 hover:bg-chart-4 text-md hover:text-black cursor-pointer col-span-2">Subscribe</Button>
                </form>
              </SheetContent>
            </Sheet>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="border-none p-4">
                <SheetHeader>
                  <SheetTitle>
                    {/*<Image src="/images/CBM TV Yellow Logo.png" width={200} height={200} className="h-10 w-auto" alt="CMB TV Logo" />*/}
                  </SheetTitle>
                </SheetHeader>
                <div className="py-4">
                  <div className="relative my-6">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/30" />
                    <Input
                      className="w-full bg-transparent border-none bg-white/5 rounded-lg h-12 pl-14 pr-4 py-2 text-white placeholder:text-white/40"
                      placeholder="Search..."
                    />
                  </div>
                  <nav className="flex flex-col space-y-4">
                    {links.map((link, index) => (
                      <Link key={index} href={link.href} className="text-lg">{link.label}</Link>
                    ))}
                  </nav>
                  <div className="mt-6 flex flex-col space-y-4">
                    <Sheet>
              <SheetTrigger asChild>
                <Button className="rounded-lg border border-white/20 h-12 py-6 min-w-32 capitalize bg-transparent text-white">
                  Sign in
                </Button>
              </SheetTrigger>
              <SheetContent side="top-center" className="w-[calc(100%-20px)] sm:w-fit top-1/2 left-1/2 -translate-1/2 h-fit p-5 pb-14 rounded-xl shadow-[0_0_0_100vw_rgba(0,0,0,0.6)] bg-white px-8 sm:px-14">
                <SheetHeader className="px-0">
                  <SheetTitle className="text-black text-2xl">Sign In</SheetTitle>
                  <SheetDescription>
                    Enter your credentials to access your account.
                  </SheetDescription>
                </SheetHeader>
                <div className="grid gap-4 py-4">
                  <div className="flex-col flex space-y-2">
                    <Label htmlFor="email" className="text-right text-black/50">Email</Label>
                    <Input id="email" type="email" className="col-span-3 h-12 text-white border-black/20 shadow-none" />
                  </div>
                  <div className="flex-col flex space-y-2">
                    <Label htmlFor="password" className="text-right text-black/50">Password</Label>
                    <Input id="password" type="password" className="col-span-3 h-12 text-white border-black/20 shadow-none" />
                  </div>
                </div>
                <Button type="submit" className="w-full h-14 hover:bg-chart-4 text-md hover:text-black cursor-pointer">Sign In</Button>
              </SheetContent>
            </Sheet>

            <Sheet>
              <SheetTrigger asChild>
                <Button className="rounded-lg bg-gradient-to-tr to-chart-5 from-chart-4 h-12 py-6 min-w-32 text-black capitalize">
                  Subscribe
                </Button>
              </SheetTrigger>
              <SheetContent side="top-center" className="w-[calc(100%-20px)] sm:w-fit top-1/2 left-1/2 -translate-1/2 h-fit p-5 pb-14 rounded-xl shadow-[0_0_0_100vw_rgba(0,0,0,0.6)] bg-white px-8 sm:px-14">
                <SheetHeader className="px-0">
                  <SheetTitle className="text-black text-2xl">Subscribe</SheetTitle>
                  <SheetDescription>Enter your credentials to access your account.</SheetDescription>
                </SheetHeader>
                <form className="grid gap-4 py-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex-col flex space-y-2">
                      <Label htmlFor="given-name-mobile" className="text-black/50">Given Name</Label>
                      <Input id="given-name-mobile" placeholder="Given Name" required className="h-12 text-white border-black/20 shadow-none" />
                    </div>
                    <div className="flex-col flex space-y-2">
                      <Label htmlFor="surname-mobile" className="text-black/50">Surname</Label>
                      <Input id="surname-mobile" placeholder="Surname" required className="h-12 text-white border-black/20 shadow-none" />
                    </div>
                  </div>

                  <div className="flex-col flex space-y-2">
                    <Label htmlFor="tel-mobile" className="text-black/50">Mobile Phone Number</Label>
                    <div className="flex items-center">
                      <span className="inline-flex items-center px-3 h-12 rounded-l-md border border-r-0 border-black/20 bg-gray-50 text-gray-500 text-sm">🇺🇬 +256</span>
                      <Input id="tel-mobile" type="tel" placeholder="771 234567" required className="h-12 rounded-l-none text-white border-black/20 shadow-none" />
                    </div>
                  </div>

                  <div className="flex-col flex space-y-2">
                    <Label htmlFor="email-subscribe-mobile" className="text-black/50">Email</Label>
                    <Input id="email-subscribe-mobile" type="email" placeholder="Email" required className="h-12 text-white border-black/20 shadow-none" />
                  </div>

                  <div className="flex-col flex space-y-2">
                    <Label htmlFor="password-subscribe-mobile" className="text-black/50">Password</Label>
                    <Input id="password-subscribe-mobile" type="password" placeholder="Password" required className="h-12 text-white border-black/20 shadow-none" />
                  </div>

                  <div className="flex-col flex space-y-2">
                    <Label htmlFor="password-confirm-mobile" className="text-black/50">Re-enter Your Password</Label>
                    <Input id="password-confirm-mobile" type="password" placeholder="Re-enter Your Password" required className="h-12 text-white border-black/20 shadow-none" />
                  </div>
                  <p className="terms-text text-xs sm:col-span-2">By creating an account, I agree to the{" "}<a href="#">Terms and Conditions</a> and{" "}<a href="#">Privacy Policy</a>.</p>
                  <Button type="submit" className="w-full h-14 hover:bg-chart-4 text-md hover:text-black cursor-pointer sm:col-span-2">Subscribe</Button>
                </form>
              </SheetContent>
            </Sheet>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
};