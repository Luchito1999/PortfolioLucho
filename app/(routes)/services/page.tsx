import Avatar from "@/components/avatar";
import AvatarServices from "@/components/avatar-services";
import CircleImage from "@/components/circle-image";
import SliderServices from "@/components/slider-services";
import TransitionPage from "@/components/transition-page";

const ServicesPage = () => {
    return(
        <>
        
        <TransitionPage />
        <CircleImage/>
        <AvatarServices/>
        <div className="grid items-center justify-center h-screen max-w-5xl gap-6 mx-auto md:grid-cols-2 md:px-20">
            <div className="max-w-[450px] mt-20 md:mt-0">
                <h1 className="text-2xl leading-tight text-center md:text-left md:text-4xl md:mb-5"> Mis <span className="font-bold text-[#f5741c]">servicios.</span></h1>
                <p className="mb-3 text-xl text-gray-300">Ofrezco servicios de desarrollo web frontend expecializados en la creación de sitiow web y aplicaciones atractivas y funcionales. Utilizando las últimas tecnologias, como HTML, CSS y JavaScript, diseño de interfaces de usuario intruitivas y responsivas que reflejan la identidad de marca de mis clientes y mejoran su presencia en línea. </p>
                <button className="px-3 py-2 rounded-lg bg-[#f5741c] hover:bg-[#f5741c]/65">Contáctate conmigo</button>
            </div>
            {/*SLIDER*/}
            <div>
                <SliderServices/>
            </div>
        </div>
        
        </>

    )
} 

export default ServicesPage;