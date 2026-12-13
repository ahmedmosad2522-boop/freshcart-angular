import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';



@Injectable({
    providedIn : 'root',
})
export class LanguageServiceService {

    private readonly platformId = inject(PLATFORM_ID);
    private readonly isBrowser = isPlatformBrowser(this.platformId);
    lang = signal<'en' | 'ar'>('en');

    toggleLang(): void {
        const nextLang =  this.lang() === 'en' ? 'ar' : 'en' ;
        this.lang.set(nextLang)
        this.applyDirection();
        if (this.isBrowser) {
            localStorage.setItem('lang', nextLang);
        };
    };

    applyDirection(): void {
        if (!this.isBrowser) {
            const isArabic = this.lang() === 'ar';
            document.documentElement.dir = isArabic ? 'rtl': 'ltr';
            document.documentElement.lang = this.lang();
        }
    };

    constructor() {

        if (this.isBrowser) {
            const savedLong = localStorage.getItem('lang');
        if (savedLong === 'ar' || savedLong === 'en') {
            this.lang.set(savedLong);
        };
            this.applyDirection();
        };
    };

    private readonly translations = {
en: {
    home: 'Home',
    shop: 'Shop',
    categories: 'Categories',
    allCategories: 'All Categories',
    brands: 'Brands',
    FreeShippingonOrders: 'Free Shipping on Orders 500 EGP',
    newArrivals: 'New Arrivals Daily',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    signOut: 'Sign Out',
    searchPlaceholder: 'Search for products, brands and more...',
    'support@freshcart.com': 'support@freshcart.com',
    help247: '24/7 Help',
    contactUs: 'Contact Us',
    openMenu: 'Open menu',
},
ar: {
    home: 'الرئيسية',
    shop: 'المتجر',
    categories: 'الأقسام',
    allCategories: 'كل الأقسام',
    brands: 'الماركات',
    FreeShippingonOrders: 'شحن مجاني للطلبات فوق 500 جنيه',
    newArrivals: 'وصل حديثاً يومياً',
    signIn: 'تسجيل الدخول',
    signUp: 'إنشاء حساب',
    signOut: 'تسجيل الخروج',
    searchPlaceholder: 'ابحث عن المنتجات والماركات والمزيد...',
    'support@freshcart.com': 'الدعم',
    help247: 'مساعدة 24/7',
    contactUs: 'تواصل معنا',
    openMenu: 'فتح القائمة',
    'Music': 'موسيقى',
    "Men's Fashion": 'أزياء رجالي',
    "Women's Fashion": 'أزياء حريمي',
    'SuperMarket': 'سوبر ماركت',
    'Baby & Toys': 'الأطفال والألعاب',
    'Home': 'المنزل',
    'Books': 'كتب',
    'Beauty & Health': 'الجمال والصحة',
    'Mobiles': 'موبايلات',
    'Electronics': 'إلكترونيات',
},
    };

    t(key: string): string {
        const dict = this.translations[this.lang()] as Record<string, string>;
        return dict[key] ?? key ;
    }

}
