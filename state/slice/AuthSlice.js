
const createAuthSlice = (set, get) => (
    {          
        memberAgreement: 0,
        getMemberAgreement()
        {
            return get().memberAgreement
        },
        setMemberAgreement(memberAgreement)
        {
            set(() => ({ memberAgreement: memberAgreement }))
        },
        
        passportFor: "",
        getPassportFor()
        {
            return get().passportFor
        },
        setPassportFor(passportFor)
        {
            set(() => ({ passportFor: passportFor }))
        },
        
        dealerAgreements: 0,
        getDealerAgreement()
        {
            return get().dealerAgreements
        },
        setDealerAgreement(dealerAgreements)
        {
            set(() => ({ dealerAgreements: dealerAgreements }))
        },
        
        affiliateAgreements: 0,
        getAffiliateAgreement()
        {
            return get().affiliateAgreements
        },
        setAffiliateAgreement(affiliateAgreements)
        {
            set(() => ({ affiliateAgreements: affiliateAgreements }))
        },
        
        passport: "",
        getPassport()
        {
            return get().passport
        },
        setPassport(passport)
        {
            set(() => ({ passport: passport }))
        },
        
        firstname: "",
        getFirstname()
        {
            return get().firstname
        },
        setFirstname(firstname)
        {
            set(() => ({ firstname: firstname }))
        },
        
        surname: "",
        getSurname()
        {
            return get().surname
        },
        setSurname(surname)
        {
            set(() => ({ surname: surname }))
        },
        
        middlename: "",
        getMiddlename()
        {
            return get().middlename
        },
        setMiddlename(middlename)
        {
            set(() => ({ middlename: middlename }))
        },
        
        email: "",
        getEmail()
        {
            return get().email
        },
        setEmail(email)
        {
            set(() => ({ email: email }))
        },

        phone: "",
        getPhone()
        {
            return get().phone
        },
        setPhone(phone)
        {
            set(() => ({ phone: phone }))
        },

        password: "",
        getPassword()
        {
            return get().password
        },
        setPassword(password)
        {
            set(() => ({ password: password }))
        },

        companyName: "",
        getCompanyName()
        {
            return get().companyName
        },
        setCompanyName(companyName)
        {
            set(() => ({ companyName: companyName }))
        },

        companyAddress: "",
        getCompanyAddress()
        {
            return get().companyAddress
        },
        setCompanyAddress(companyAddress)
        {
            set(() => ({ companyAddress: companyAddress }))
        },

        rcNumber: "",
        getRcNumber()
        {
            return get().rcNumber
        },
        setRcNumber(rcNumber)
        {
            set(() => ({ rcNumber: rcNumber }))
        },

        mode: "",
        getMode()
        {
            return get().mode
        },
        setMode(mode)
        {
            set(() => ({ mode: mode }))
        },

    }   
)

export default createAuthSlice