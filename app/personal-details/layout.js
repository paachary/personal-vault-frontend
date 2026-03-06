import Navigation from "@/components/navigation/navigation";

function DashboardLayoutPage({
    items,
    itemDetails,
    personalDetails,
    children,
}) {
    return (
        <>
            <Navigation />
            {children}
            {personalDetails}
            <div className="details-container">
                <div className="sidebar-container">{items}</div>
                <div className="item-details-container">{itemDetails}</div>
            </div>
        </>
    );
}
export default DashboardLayoutPage;
