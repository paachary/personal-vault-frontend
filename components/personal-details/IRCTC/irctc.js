import CarouselPage from "@/components/layout/carousel";

export default function IRCTCDetail({ data, item }) {
    return (
        <>
            <CarouselPage
                data={data}
                item={item}
                pk="id"
                titleAttr="user_name"
                topicAttr="email_id"
                bodyAttr="password"
            />
        </>
    );
}
