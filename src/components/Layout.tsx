import React from 'react'
import Navbar from './Navbar'

interface LayoutProps {
    children: React.ReactNode
}

function Layout ({ children }: LayoutProps ) {
    return(
        <div className="min-h-screen flex flex-col bg-gray-100">
            <Navbar />
            <main className="flex-1">{children}</main>
            <footer dir="ltr" className="border-t border-gray-200 px-4 py-5 text-center text-xs text-gray-500">
                © 2026 <strong>ALAA ALJANABY</strong> &nbsp;|&nbsp; Designed &amp; Built by Alaa &nbsp;|&nbsp; Baghdad, Iraq
            </footer>
        </div>
    )
}

export default Layout