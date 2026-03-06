import AadhaarDetailsPage from "@/components/personal-details/aadhaar/aadhaar-details";
import AddAadhaarDetailsPage from "@/components/personal-details/aadhaar/add/add-aadhaar-details";
import EditAadhaarDetailsPage from "@/components/personal-details/aadhaar/edit/edit-aadhaar-details";
import DeleteAdhaarDetails from "@/components/personal-details/aadhaar/delete/delete-aadhaar-details";

import PanDetailsPage from "@/components/personal-details/pan/pan-details";
import AddPanDetailsPage from "@/components/personal-details/pan/add/add-pan-details";
import EditPanDetailsPage from "@/components/personal-details/pan/edit/edit-pan-details";
import DeletePANDetails from "@/components/personal-details/pan/delete/delete-pan-details";

import PRANDetailsPage from "@/components/personal-details/pran/pran-details";
import AddPRANDetailsPage from "@/components/personal-details/pran/add/add-pran-details";
import EditPRANDetailsPage from "@/components/personal-details/pran/edit/edit-pran-details";
import DeletePRANDetails from "@/components/personal-details/pran/delete/delete-pran-details";

import BankDetailsPage from "@/components/personal-details/banks/bank";
import ViewBankDetails from "@/components/personal-details/banks/view/view-bank-details";
import AddBankDetailsPage from "@/components/personal-details/banks/add/add-bank-details";
import EditBankDetailsPage from "@/components/personal-details/banks/edit/edit-bank-details";
import DeleteBankItemDetails from "@/components/personal-details/banks/delete/delete-bank_item-details";

import PassportDetailsPage from "@/components/personal-details/passports/passports";
import ViewPassportetails from "@/components/personal-details/passports/view/view-passport-details";
import AddPassportDetailsPage from "@/components/personal-details/passports/add/add-passport-details";
import EditPassportDetailsPage from "@/components/personal-details/passports/edit/edit-passport-details";
import DeletePassportDetails from "@/components/personal-details/passports/delete/delete-passport-details";

import EmailsDetails from "@/components/personal-details/emails/emails";
import AddEmailDetailsPage from "@/components/personal-details/emails/add/add-email-details";
import EditEmailDetailsPage from "@/components/personal-details/emails/edit/edit-email-details";
import DeleteEmailItemDetails from "@/components/personal-details/emails/delete/delete-email_item-details";

import MutualFundDetailsPage from "@/components/personal-details/mutual-funds/mutual-funds";
import ViewMutualFundDetails from "@/components/personal-details/mutual-funds/view/view-mf-details";
import AddMutualFundDetailsPage from "@/components/personal-details/mutual-funds/add/add-mf-details";
import DeleteMutualFundItemDetails from "@/components/personal-details/mutual-funds/delete/delete-mf_item-details";
import EditMutualFundDetailsPage from "@/components/personal-details/mutual-funds/edit/edit-mf-details";

import IRCTCDetail from "@/components/personal-details/IRCTC/irctc";
import ViewIRCTCDetails from "@/components/personal-details/IRCTC/view/view-irctc-details";
import AddIRCTCDetailsPage from "@/components/personal-details/IRCTC/add/add-irctc-details";
import EditIRCTCDetailsPage from "@/components/personal-details/IRCTC/edit/edit-irctc-details";
import DeleteIRCTCItemDetails from "@/components/personal-details/IRCTC/delete/delete-irctc_item-details";

import MiscDetail from "@/components/personal-details/misc/misc";
import ViewMiscDetails from "@/components/personal-details/misc/view/view-misc-details";
import AddMiscDetailsPage from "@/components/personal-details/misc/add/add-misc-details";
import EditMiscDetailsPage from "@/components/personal-details/misc/edit/edit-misc-details";
import DeleteMiscItemDetails from "@/components/personal-details/misc/delete/delete-misc_item-details";

const componentMap = {
    PAN: {
        view: PanDetailsPage,
        delete: DeletePANDetails,
        edit: EditPanDetailsPage,
        add: AddPanDetailsPage,
    },
    Aadhaar: {
        view: AadhaarDetailsPage,
        delete: DeleteAdhaarDetails,
        edit: EditAadhaarDetailsPage,
        add: AddAadhaarDetailsPage,
    },
    PRAN: {
        view: PRANDetailsPage,
        edit: EditPRANDetailsPage,
        add: AddPRANDetailsPage,
        delete: DeletePRANDetails,
    },
    Banks: {
        view: BankDetailsPage,
        add: AddBankDetailsPage,
        edit: EditBankDetailsPage,
        delete: DeleteBankItemDetails,
        viewDetails: ViewBankDetails,
    },
    Passports: {
        view: PassportDetailsPage,
        delete: DeletePassportDetails,
        edit: EditPassportDetailsPage,
        add: AddPassportDetailsPage,
        viewDetails: ViewPassportetails,
    },

    Emails: {
        view: EmailsDetails,
        edit: EditEmailDetailsPage,
        add: AddEmailDetailsPage,
        delete: DeleteEmailItemDetails,
    },
    MFs: {
        view: MutualFundDetailsPage,
        viewDetails: ViewMutualFundDetails,
        add: AddMutualFundDetailsPage,
        delete: DeleteMutualFundItemDetails,
        edit: EditMutualFundDetailsPage,
    },
    IRCTC: {
        view: IRCTCDetail,
        viewDetails: ViewIRCTCDetails,
        add: AddIRCTCDetailsPage,
        delete: DeleteIRCTCItemDetails,
        edit: EditIRCTCDetailsPage,
    },
    Misc: {
        view: MiscDetail,
        viewDetails: ViewMiscDetails,
        add: AddMiscDetailsPage,
        edit: EditMiscDetailsPage,
        delete: DeleteMiscItemDetails,
    },
};

export default function getComponentMap(item) {
    return componentMap[item];
}
