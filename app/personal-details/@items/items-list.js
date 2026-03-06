import ItemLink from "./item-link";

function ItemList({ itemsList }) {
    return (
        <>
            {itemsList &&
                itemsList.map((item) => (
                    <li key={item}>
                        <ItemLink
                            href={`/personal-details/${item}`}
                            item={item}
                        />
                    </li>
                ))}
        </>
    );
}

export default ItemList;
