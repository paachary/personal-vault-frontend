import CarouselPage from "@/components/layout/carousel";

export default function MiscDetail({ data, item }) {
    return (
        <>
            <CarouselPage
                data={data}
                item={item}
                pk="id"
                titleAttr="description"
            />
        </>
    );
}
