import NavBarFac from "@/components/NavBarFac";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>){
    return (
        <div>
          <NavBarFac/>
            <h1 className='text-center text-2xl font-bold text-green-600'>
                WOW WOW WOW/
            </h1>
            {children}
        </div>
    )
}