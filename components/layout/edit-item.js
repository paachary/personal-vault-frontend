import Modal from "../common/modal/modal";

function EditModal({ item, isModalOpen, setIsModalOpen, children }) {
    return (
        <>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <h2 style={{ textAlign: "center" }}>Edit {item} Details</h2>
                {children}
            </Modal>
        </>
    );
}

export default EditModal;
