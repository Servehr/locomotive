const createContentSlice = (set, get) => (
    {         
        aboutUs: "",
        getAboutUs()
        {
            return get().aboutUs
        },
        setAboutUs(aboutUs)
        {
            set(() => ({ aboutUs: aboutUs }))
        },

        contactUs: "",
        getContactUs()
        {
            return get().contactUs
        },
        setContactUs(contactUs)
        {
            set(() => ({ contactUs: contactUs }))
        },

        agreement: "",
        getAgreement()
        {
            return get().agreement
        },
        setAgreement(agreement)
        {
            set(() => ({ agreement: agreement }))
        },

        maceosContent: "",
        getMaceosContent()
        {
            return get().maceosContent
        },
        setMaceosContent(maceosContent)
        {
            set(() => ({ maceosContent: maceosContent }))
        },
    }   
)

export default createContentSlice