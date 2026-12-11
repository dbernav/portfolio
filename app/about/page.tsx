import AboutSwitcher from "@/src/components/AboutSwitcher"

export default function About() {
     return(
        <main className="mx-auto w-full px-6 py-12">
            <header className="mb-3 flex justify-center text-3xl font-semibold uppercase tracking-widest">
                About Me
           </header>

           <div>
                <AboutSwitcher />
           </div>
        </main>
     )
 }  