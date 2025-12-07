import Carousel from "react-multi-carousel";
import { ResponsiveType } from "react-multi-carousel/lib/types";
import "react-multi-carousel/lib/styles.css";
import Image from "next/image";

const BreakpointSlides: ResponsiveType = {
    desktop: {
        breakpoint: { max: 3000, min: 1024 },
        items: 1,
    },
    tablet: {
        breakpoint: { max: 1024, min: 530 },
        items: 1,
    },
    mobile: {
        breakpoint: { max: 530, min: 0 },
        items: 1,
    },
};

export default function CustomSimplecarousel({carouselData}:{carouselData:any}) {
    return (
        <Carousel
            responsive={BreakpointSlides}
            ssr
            infinite
            itemClass="carousel-item"
            autoPlay
            className="customSimplecarousel"
        >
            {carouselData?.map((item:any) => {
                return (
                    <Image
                        key={item.id}
                        alt="Gundam"
                        src={item?.url}
                        priority
                        width={700}
                        height={375}
                    />
                )
            })}
        </Carousel>
    );
}
