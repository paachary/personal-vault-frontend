import AddEditPassportPage from "../common/add-edit-passport-page";

function EditPassportDetailsPage({ item, data, itemSearched }) {
    return (
        <AddEditPassportPage
            mode="edit"
            data={data}
            item={item}
            itemSearched={itemSearched}
        />
    );
}

// <GridFormContainer>
//     <EditPassportDetailsForm>
//         <GridForm>
//             <InputPage
//                 label="Passport Number"
//                 name="passport_number"
//                 value={data?.passport_number}
//                 style={{ textTransform: "uppercase" }}
//             />

//             <InputPage
//                 label="Issue Date"
//                 name="issue_date"
//                 value={data?.issue_date}
//                 type="date"
//             />

//             <InputPage
//                 label="Expiry Date"
//                 name="expiry_date"
//                 type="date"
//                 value={data?.expiry_date}
//             />
//         </GridForm>
//     </EditPassportDetailsForm>
// </GridFormContainer>

export default EditPassportDetailsPage;
