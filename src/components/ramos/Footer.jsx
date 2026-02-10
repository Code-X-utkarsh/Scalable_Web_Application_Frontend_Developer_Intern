import React from 'react';
import { QrCode } from 'lucide-react';

export default function RamosFooter() {
    return (
        <footer className="px-4 pb-6 bg-white flex justify-center w-full">
            {/* Container: Matches blueprint 'width: full', 'padding: large' */}
            <div className="bg-ramos-black text-white rounded-[30px] md:rounded-[50px] px-6 md:px-12 py-12 md:py-16 w-full relative overflow-hidden">

                {/* Content Container */}
                <div className="relative z-10">

                    {/* --- TOP ROW: Navigation & Primary Contact --- */}
                    <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-12">
                        {/* Secondary Navigation Links */}
                        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-500 font-medium max-w-xs">
                            {['About', 'Why Us', 'Platform', 'Pricing', 'Contacts'].map((item) => (
                                <a key={item} href="#" className="hover:text-white transition-colors">{item}</a>
                            ))}
                        </div>

                        {/* Primary Contact Email */}
                        <a href="mailto:hello@ramos.com" className="text-3xl md:text-5xl font-ramos font-light tracking-tight hover:text-ramos-accent-yellow transition-colors leading-none">
                            hello@ramos.com
                        </a>
                    </div>

                    {/* Divider: Low contrast horizontal line */}
                    <div className="h-px bg-white/10 w-full mb-10"></div>

                    {/* --- MIDDLE ROW: Physical Locations & Socials --- */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                        {/* Location 1 */}
                        <div>
                            <h4 className="text-white text-base font-semibold mb-2">Warrensville Heights</h4>
                            <div className="text-gray-500 leading-relaxed text-sm">
                                <p>14418 Vineyard Drive, NC</p>
                                <p>44128</p>
                            </div>
                        </div>

                        {/* Location 2 */}
                        <div>
                            <h4 className="text-white text-base font-semibold mb-2">Saint Louis</h4>
                            <div className="text-gray-500 leading-relaxed text-sm">
                                <p>1366 Penn Street</p>
                                <p>63101</p>
                            </div>
                        </div>

                        {/* Social Links (Platform List) */}
                        <div className="lg:col-span-2 flex flex-col md:flex-row lg:justify-end gap-6 md:gap-8 text-lg font-medium">
                            {['Linkedin', 'Instagram', 'Facebook'].map((social) => (
                                <a key={social} href="#" className="hover:text-white transition-colors">{social}</a>
                            ))}
                        </div>
                    </div>

                    {/* --- BOTTOM ROW: Brand Mark, Legal, Auxiliary --- */}
                    <div className="flex flex-col xl:flex-row justify-between items-end gap-8">

                        {/* Brand Mark: Oversized Logo */}
                        <div className="relative leading-none select-none">
                      <span className="text-[80px] sm:text-[100px] md:text-[140px] font-ramos font-medium tracking-tighter block -mb-2 md:-mb-6">
                          Ramos
                      </span>
                            <sup className="absolute top-2 md:top-6 -right-2 md:-right-4 text-xl md:text-3xl font-light">
                                ®
                            </sup>
                        </div>

                        {/* Legal Links & Auxiliary Element (QR) */}
                        <div className="flex flex-col md:flex-row items-center md:items-end gap-6 w-full xl:w-auto xl:pb-2">
                            {/* Legal Links */}
                            <div className="flex gap-6 text-xs text-gray-500 font-medium order-2 md:order-1">
                                <a href="#" className="hover:text-white transition-colors">Privacy policy</a>
                                <a href="#" className="hover:text-white transition-colors">License agreement</a>
                            </div>

                            {/* Auxiliary Element: QR Code */}
                            <div className="bg-white p-2 rounded-xl order-1 md:order-2 shadow-lg">
                                <QrCode size={60} className="text-ramos-black" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}