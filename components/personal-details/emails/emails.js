import CarouselPage from "@/components/layout/carousel";

export default function EmailsDetail({ data, item }) {
    return (
        <>
            <CarouselPage
                data={data}
                item={item}
                pk="id"
                titleAttr="entity"
                topicAttr="email_id"
                bodyAttr="password"
            />
        </>
    );
}
