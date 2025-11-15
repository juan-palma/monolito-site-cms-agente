import { Banners } from './../../cms/src/collections/Banners';
import type { GeneralSite, PageHome, Footer as typeFooter, Contact, Banner } from "cms";

export type PageData =  PageHome ;

export interface LayoutProps {
	dataGlobal: GeneralSite;
	data: PageData;
	dataFooter: typeFooter;
	dataContacts: Contact;
	dataBanners: Banner[];
}