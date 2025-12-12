import svgPaths from "./svg-ox4kp1e5f3";
import clsx from "clsx";
import imgIllustration7 from "figma:asset/a6efe0c891862342156e4416998997861b499888.png";
import imgIllustration4 from "figma:asset/15603aa6d0e74491edeae001933e8703de483b26.png";
type Wrapper1Props = {
  additionalClassNames?: string;
};

function Wrapper1({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper1Props>) {
  return (
    <div className={clsx("size-[54px]", additionalClassNames)}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 54 54">
        {children}
      </svg>
    </div>
  );
}
type ContactsVectorProps = {
  additionalClassNames?: string;
};

function ContactsVector({ children, additionalClassNames = "" }: React.PropsWithChildren<ContactsVectorProps>) {
  return (
    <div className={clsx("absolute top-[calc(50%+3195px)] translate-y-[-50%]", additionalClassNames)}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        {children}
      </svg>
    </div>
  );
}
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return (
    <div style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }} className={clsx("absolute flex flex-col font-['Bricolage_Grotesque:SemiBold',sans-serif] font-semibold justify-center leading-[0] text-[#00373e] text-[30px] text-center top-[4352px] tracking-[0.5px] translate-x-[-50%] translate-y-[-50%]", additionalClassNames)}>
      <p className="leading-[normal]">{children}</p>
    </div>
  );
}
type Helper1Props = {
  additionalClassNames?: string;
};

function Helper1({ additionalClassNames = "" }: Helper1Props) {
  return (
    <div className={clsx("absolute flex h-[322px] items-center justify-center top-[2031px] w-[229.197px]", additionalClassNames)}>
      <div className="flex-none rotate-[180deg] scale-y-[-100%]">
        <div className="h-[322px] relative w-[229.197px]" data-name="Illustration_10">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 230 322">
            <path d={svgPaths.p286eec00} fill="var(--fill-0, #D9D9D9)" id="Illustration_10" />
          </svg>
        </div>
      </div>
    </div>
  );
}
type ButtonText1Props = {
  text: string;
  additionalClassNames?: string;
};

function ButtonText1({ text, additionalClassNames = "" }: ButtonText1Props) {
  return (
    <div className={clsx("absolute content-stretch flex gap-[10px] h-[54px] items-center px-[39px] py-[15px] top-[2291px]", additionalClassNames)}>
      <div className="absolute inset-0 rounded-[100px]">
        <div aria-hidden="true" className="absolute border border-[#00373e] border-solid inset-0 pointer-events-none rounded-[100px]" />
      </div>
      <p className="capitalize font-['Bricolage_Grotesque:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#00373e] text-[20px] text-center text-nowrap tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
        {text}
      </p>
    </div>
  );
}
type HelperProps = {
  additionalClassNames?: string;
};

function Helper({ additionalClassNames = "" }: HelperProps) {
  return (
    <div className={clsx("absolute left-[calc(91.67%-61px)] size-[42px]", additionalClassNames)}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42 42">
        <g id="Group 1">
          <circle cx="21" cy="21" fill="var(--fill-0, #F7F6F4)" id="Ellipse 5" r="21" />
          <path d={svgPaths.p1be4b200} fill="var(--fill-0, #00373E)" id="+" />
        </g>
      </svg>
    </div>
  );
}
type ContactsHelper1Props = {
  additionalClassNames?: string;
};

function ContactsHelper1({ additionalClassNames = "" }: ContactsHelper1Props) {
  return (
    <div className={clsx("absolute h-0 left-[calc(50%+50px)] w-[450px]", additionalClassNames)}>
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 450 1">
          <line id="Line 1" stroke="var(--stroke-0, #00373E)" x2="450" y1="0.5" y2="0.5" />
        </svg>
      </div>
    </div>
  );
}
type ContactsHelperProps = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function ContactsHelper({ text, text1, additionalClassNames = "" }: ContactsHelperProps) {
  return (
    <p style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }} className={clsx("absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[34px] text-[#00373e] text-[20px] text-nowrap tracking-[0.5px] whitespace-pre", additionalClassNames)}>
      <span className="font-['Bricolage_Grotesque:Bold',sans-serif] font-bold" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
        {text}
      </span>
      {text1}
    </p>
  );
}
type ButtonTextProps = {
  text: string;
  additionalClassNames?: string;
};

function ButtonText({ text, additionalClassNames = "" }: ButtonTextProps) {
  return (
    <div className={clsx("absolute content-stretch flex gap-[10px] h-[54px] items-center left-[160px] px-[39px] py-[15px]", additionalClassNames)}>
      <div className="absolute bg-[#00373e] inset-0 rounded-[100px]" />
      <p className="capitalize font-['Bricolage_Grotesque:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[20px] text-center text-nowrap text-white tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
        {text}
      </p>
    </div>
  );
}
type Text2Props = {
  text: string;
  additionalClassNames?: string;
};

function Text2({ text, additionalClassNames = "" }: Text2Props) {
  return (
    <div style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }} className={clsx("absolute flex flex-col font-['Bricolage_Grotesque:SemiBold',sans-serif] font-semibold justify-center leading-[0] text-[#00373e] text-[40px] tracking-[0.5px] translate-y-[-50%]", additionalClassNames)}>
      <p className="leading-[normal]">{text}</p>
    </div>
  );
}
type Text1Props = {
  text: string;
  additionalClassNames?: string;
};

function Text1({ text, additionalClassNames = "" }: Text1Props) {
  return (
    <div style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }} className={clsx("absolute flex flex-col font-['Bricolage_Grotesque:Bold',sans-serif] font-bold justify-center leading-[0] text-[#00373e] text-[52px] tracking-[0.5px] translate-y-[-50%] w-[440px]", additionalClassNames)}>
      <p className="leading-[normal]">{text}</p>
    </div>
  );
}
type TextProps = {
  text: string;
  additionalClassNames?: string;
};

function Text({ text, additionalClassNames = "" }: TextProps) {
  return (
    <div style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }} className={clsx("absolute flex flex-col font-['Bricolage_Grotesque:Bold',sans-serif] font-bold justify-center leading-[0] left-1/2 text-[#00373e] text-[52px] text-center tracking-[0.5px] translate-x-[-50%] translate-y-[-50%] w-[440px]", additionalClassNames)}>
      <p className="leading-[normal]">{text}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-[#f7f6f4] relative size-full" data-name="Home">
      <div className="absolute contents left-[100px] top-[7738px]" data-name="Footer">
        <div className="absolute bg-[#00373e] h-[460px] left-1/2 rounded-[50px] top-[7738px] w-[620px]" />
        <div className="absolute bg-white h-[460px] left-[100px] rounded-[50px] top-[7738px] w-[570px]" />
        <div className="absolute h-[244px] left-[calc(75%+32px)] top-[7774px] w-[228.376px]" data-name="illustration_7">
          <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgIllustration7} />
        </div>
        <div className="absolute content-stretch flex gap-[10px] h-[54px] items-center justify-center left-[calc(50%+70px)] px-[39px] py-[15px] top-[8075px] w-[480px]" data-name="Button">
          <div className="absolute bg-white inset-0 rounded-[100px]" />
          <p className="capitalize font-['Bricolage_Grotesque:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#00373e] text-[20px] text-center text-nowrap tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            Find Support now
          </p>
        </div>
        <p className="absolute capitalize font-['Bricolage_Grotesque:Bold',sans-serif] font-bold leading-[normal] left-[calc(12.5%-20px)] text-[#00373e] text-[40px] text-nowrap top-[7778px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Solus
        </p>
        <p className="absolute capitalize font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[calc(16.67%+87px)] text-[#00373e] text-[18px] text-nowrap top-[7866px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Instagram
        </p>
        <p className="absolute capitalize font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[calc(16.67%+87px)] text-[#00373e] text-[18px] text-nowrap top-[7908px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Facebook
        </p>
        <p className="absolute capitalize font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[calc(16.67%+87px)] text-[#00373e] text-[18px] text-nowrap top-[7950px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          YouTube
        </p>
        <p className="absolute capitalize font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[calc(16.67%+87px)] text-[#00373e] text-[18px] text-nowrap top-[7992px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          LinkedIn
        </p>
        <p className="absolute capitalize font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[calc(25%+125px)] text-[#00373e] text-[18px] text-nowrap top-[7866px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Terms of use
        </p>
        <p className="absolute capitalize font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[calc(25%+125px)] text-[#00373e] text-[18px] text-nowrap top-[7908px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Privacy Policy
        </p>
        <p className="absolute capitalize font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[160px] text-[#b8b8b8] text-[18px] text-nowrap top-[8112px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          © [2035] Solus. All rights reserved.
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[160px] text-[#00373e] text-[18px] text-nowrap top-[7866px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          About
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[160px] text-[#00373e] text-[18px] text-nowrap top-[7908px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Services
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[160px] text-[#00373e] text-[18px] text-nowrap top-[7950px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Therapists
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[160px] text-[#00373e] text-[18px] text-nowrap top-[7992px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Resources
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[160px] text-[#00373e] text-[18px] text-nowrap top-[8034px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Contact
        </p>
        <div className="absolute flex flex-col font-['Bricolage_Grotesque:Bold',sans-serif] font-bold justify-center leading-[0] left-[calc(66.67%-170px)] text-[44px] text-white top-[7919px] tracking-[0.5px] translate-y-[-50%] w-[295px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          <p className="leading-[normal]">Find Support, Guidance, and Balance.</p>
        </div>
      </div>
      <div className="absolute contents left-[100px] top-[6662px]" data-name="Contacts">
        <Text text="We’re Here to Support You" additionalClassNames="top-[6761px]" />
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[34px] left-[calc(50%+0.5px)] text-[#00373e] text-[22px] text-center top-[6843px] tracking-[0.5px] translate-x-[-50%] w-[563px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Whether you have questions, need help getting started, or want to learn more — reach out anytime.
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Medium',sans-serif] font-medium leading-[normal] left-1/2 text-[#00373e] text-[14px] text-center text-nowrap top-[6662px] tracking-[0.5px] translate-x-[-50%] uppercase whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Get in Touch
        </p>
        <div className="absolute bg-white h-[627px] left-1/2 rounded-[50px] top-[6991px] translate-x-[-50%] w-[1240px]" />
        <div className="absolute flex flex-col font-['Bricolage_Grotesque:SemiBold',sans-serif] font-semibold justify-center leading-[0] left-[calc(16.67%-70px)] text-[#00373e] text-[30px] top-[7079px] tracking-[0.5px] translate-y-[-50%] w-[247px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          <p className="leading-[normal]">Contact Details:</p>
        </div>
        <div className="absolute flex flex-col font-['Bricolage_Grotesque:SemiBold',sans-serif] font-semibold justify-center leading-[0] left-[calc(66.67%-190px)] text-[#00373e] text-[30px] text-nowrap top-[7079px] tracking-[0.5px] translate-y-[-50%]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          <p className="leading-[normal] whitespace-pre">Send Us a Message</p>
        </div>
        <ContactsHelper text="Email" text1=": support@solus.com" additionalClassNames="left-[calc(16.67%-70px)] top-[7144px]" />
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[34px] left-[calc(20.83%-130px)] text-[#00373e] text-[20px] text-nowrap top-[7514px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          We typically respond within 12 hours.
        </p>
        <ContactsHelper text="Phone" text1=": +1 (123) 456-7890" additionalClassNames="left-[calc(16.67%-70px)] top-[7193px]" />
        <ContactsHelper text="Address" text1=": 123 Wellness Way, Calm City, CA 90210" additionalClassNames="left-[calc(25%-190px)] top-[7242px]" />
        <div className="absolute bg-[#fdf7f1] h-[401px] left-1/2 rounded-[50px] top-[7147px] w-[550px]" />
        <ContactsVector additionalClassNames="aspect-[36/36] left-[11.81%] right-[86.53%]">
          <path d={svgPaths.p2e1a3d00} fill="var(--fill-0, #00373E)" id="vector" />
        </ContactsVector>
        <ContactsVector additionalClassNames="aspect-[40/40] left-[14.86%] right-[83.47%]">
          <path d={svgPaths.p20e6c180} fill="var(--fill-0, #00373E)" id="vector" />
        </ContactsVector>
        <ContactsVector additionalClassNames="aspect-[36/36] left-[17.92%] right-[80.42%]">
          <g id="vector">
            <path clipRule="evenodd" d={svgPaths.p258b34b0} fill="#00373E" fillRule="evenodd" />
            <path d={svgPaths.p35ea5400} fill="#00373E" />
            <path clipRule="evenodd" d={svgPaths.p14637180} fill="#00373E" fillRule="evenodd" />
          </g>
        </ContactsVector>
        <div className="absolute aspect-[36/34.8387] left-[20.97%] right-[77.29%] top-[calc(50%+3195px)] translate-y-[-50%]" data-name="vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
            <path d={svgPaths.p2ceee100} fill="var(--fill-0, #00373E)" id="vector" />
          </svg>
        </div>
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[34px] left-[calc(54.17%-10px)] text-[#00373e] text-[20px] text-nowrap top-[7192px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Email
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[34px] left-[calc(54.17%-10px)] text-[20px] text-[rgba(0,55,62,0.2)] text-nowrap top-[7231px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Email
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[34px] left-[calc(58.33%-70px)] text-[20px] text-[rgba(0,55,62,0.2)] text-nowrap top-[7345px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Message
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[34px] left-[calc(58.33%-70px)] text-[#00373e] text-[20px] text-nowrap top-[7281px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Message
        </p>
        <div className="absolute content-stretch flex gap-[10px] h-[54px] items-center justify-center left-[calc(50%+50px)] px-[39px] py-[15px] top-[7434px] w-[450px]" data-name="Button">
          <div className="absolute bg-[#00373e] inset-0 rounded-[100px]" />
          <p className="capitalize font-['Bricolage_Grotesque:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[20px] text-center text-nowrap text-white tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            Send Message
          </p>
        </div>
        <ContactsHelper1 additionalClassNames="top-[7270px]" />
        <ContactsHelper1 additionalClassNames="top-[7384px]" />
      </div>
      <div className="absolute contents left-[100px] top-[5537px]" data-name="FAQ">
        <Text1 text="Frequently Asked Questions" additionalClassNames="left-[calc(20.83%-150px)] top-[5656px]" />
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[34px] left-[150px] text-[#00373e] text-[22px] top-[5758px] tracking-[0.5px] w-[476px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Find answers to common questions about our services, therapy, and mental well-being.
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Medium',sans-serif] font-medium leading-[normal] left-[150px] text-[#00373e] text-[14px] text-nowrap top-[5537px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          NEED HELP?
        </p>
        <div className="absolute bg-white h-[92px] left-1/2 rounded-[30px] top-[5758px] w-[620px]" />
        <div className="absolute bg-white h-[92px] left-1/2 rounded-[30px] top-[5870px] w-[620px]" />
        <div className="absolute bg-white h-[126px] left-1/2 rounded-[30px] top-[5982px] w-[620px]" />
        <div className="absolute bg-white h-[126px] left-1/2 rounded-[30px] top-[6240px] w-[620px]" />
        <div className="absolute bg-white h-[92px] left-1/2 rounded-[30px] top-[6128px] w-[620px]" />
        <div className="absolute bg-white h-[126px] left-1/2 rounded-[30px] top-[6386px] w-[620px]" />
        <Helper additionalClassNames="top-[5783px]" />
        <Helper additionalClassNames="top-[5895px]" />
        <Helper additionalClassNames="top-[6024px]" />
        <Helper additionalClassNames="top-[6282px]" />
        <Helper additionalClassNames="top-[6153px]" />
        <Helper additionalClassNames="top-[6428px]" />
        <p className="absolute font-['Bricolage_Grotesque:Medium',sans-serif] font-medium leading-[34px] left-[calc(50%+50px)] text-[#00373e] text-[20px] top-[5787px] tracking-[0.5px] w-[476px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          How do I book a therapy session?
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Medium',sans-serif] font-medium leading-[34px] left-[calc(50%+50px)] text-[#00373e] text-[20px] top-[5899px] tracking-[0.5px] w-[476px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Are online sessions available?
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Medium',sans-serif] font-medium leading-[34px] left-[calc(50%+50px)] text-[#00373e] text-[20px] top-[6011px] tracking-[0.5px] w-[476px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          What’s the difference between therapy and coaching?
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Medium',sans-serif] font-medium leading-[34px] left-[calc(50%+50px)] text-[#00373e] text-[20px] top-[6269px] tracking-[0.5px] w-[476px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Can I switch therapists if I don’t feel the right connection?
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Medium',sans-serif] font-medium leading-[34px] left-[calc(50%+50px)] text-[#00373e] text-[20px] top-[6157px] tracking-[0.5px] w-[476px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Do I need a subscription to access services?
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Medium',sans-serif] font-medium leading-[34px] left-[calc(50%+50px)] text-[#00373e] text-[20px] top-[6415px] tracking-[0.5px] w-[476px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Is my information and session history kept confidential?
        </p>
        <div className="absolute h-[602px] left-[100px] rounded-[60px] top-[5910px] w-[570px]" data-name="Illustration">
          <div className="absolute bg-[#f9e6d0] bottom-0 h-[385px] left-0 rounded-[60px] w-[570px]" />
          <div className="absolute bottom-0 h-[574px] left-[70px] w-[376.788px]" data-name="illustration_4">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgIllustration4} />
          </div>
        </div>
      </div>
      <div className="absolute contents left-[100px] top-[4800px]" data-name="Community">
        <div className="absolute bg-white h-[587px] left-[100px] rounded-[59px] top-[4800px] w-[1240px]" />
        <div className="absolute bg-[#d9d9d9] h-[587px] left-[calc(41.67%+28px)] rounded-br-[59px] rounded-tr-[59px] top-[4800px] w-[712px]" data-name="Illustration_11" />
        <p className="absolute font-['Bricolage_Grotesque:Medium',sans-serif] font-medium leading-[normal] left-[160px] text-[#00373e] text-[14px] text-nowrap top-[4870px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          COMMUNITY
        </p>
        <Text1 text="You’re Not Alone on This Journey" additionalClassNames="left-[calc(20.83%-140px)] top-[4989px]" />
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[34px] left-[160px] text-[#00373e] text-[22px] top-[5091px] tracking-[0.5px] w-[476px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Connect with others, share experiences, and find encouragement in a safe, supportive space.
        </p>
        <ButtonText text="Join the Community" additionalClassNames="overflow-clip top-[5243px]" />
      </div>
      <div className="absolute contents left-[100px] top-[3927px]" data-name="Resources">
        <Text text="Resources for Your Well-being" additionalClassNames="top-[4026px]" />
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[34px] left-1/2 text-[#00373e] text-[22px] text-center top-[4108px] tracking-[0.5px] translate-x-[-50%] w-[476px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Explore expert insights, self-care guides, and tools to support your mental health.
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Medium',sans-serif] font-medium leading-[normal] left-[calc(50%+0.5px)] text-[#00373e] text-[14px] text-center text-nowrap top-[3927px] tracking-[0.5px] translate-x-[-50%] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>{`EXPLORE & LEARN`}</p>
        <div className="absolute contents left-[100px] top-[4256px]" data-name="Resource 1">
          <div className="absolute bg-white h-[404px] left-[100px] rounded-[59px] top-[4256px] w-[387px]" />
          <Wrapper additionalClassNames="left-[calc(16.67%+53.5px)] w-[247px]">{`Articles & Guides`}</Wrapper>
          <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[26px] left-[293.5px] text-[#00373e] text-[18px] text-center top-[4408px] tracking-[0.5px] translate-x-[-50%] w-[307px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            Practical tips on stress management, mindfulness, and emotional resilience.
          </p>
          <div className="absolute content-stretch flex gap-[10px] h-[54px] items-center left-[calc(8.33%+96px)] px-[39px] py-[15px] top-[4546px]" data-name="Button">
            <div className="absolute bg-[#efc01d] inset-0 rounded-[100px]" />
            <p className="capitalize font-['Bricolage_Grotesque:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[20px] text-center text-nowrap text-white tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
              Explore
            </p>
          </div>
        </div>
        <div className="absolute contents left-[calc(50%+0.5px)] top-[4256px] translate-x-[-50%]" data-name="Resource 2">
          <div className="absolute bg-white h-[404px] left-[calc(50%+0.5px)] rounded-[59px] top-[4256px] translate-x-[-50%] w-[387px]" />
          <Wrapper additionalClassNames="left-[calc(50%+0.5px)] w-[287px]">{`Meditation & Relaxation`}</Wrapper>
          <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[26px] left-[calc(50%+0.5px)] text-[#00373e] text-[18px] text-center top-[4408px] tracking-[0.5px] translate-x-[-50%] w-[307px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            Audio sessions for guided meditation and deep breathing exercises.
          </p>
          <div className="absolute content-stretch flex gap-[10px] h-[54px] items-center left-[calc(50%+0.5px)] px-[39px] py-[15px] top-[4546px] translate-x-[-50%]" data-name="Button">
            <div className="absolute bg-[#4ccbbb] inset-0 rounded-[100px]" />
            <p className="capitalize font-['Bricolage_Grotesque:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[20px] text-center text-nowrap text-white tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
              Explore
            </p>
          </div>
        </div>
        <div className="absolute contents left-[calc(66.67%-6px)] top-[4256px]" data-name="Resource 3">
          <div className="absolute bg-white h-[404px] left-[calc(66.67%-6px)] rounded-[59px] top-[4256px] w-[387px]" />
          <Wrapper additionalClassNames="left-[calc(83.33%-52.5px)] w-[287px]">{`Webinars & Workshops`}</Wrapper>
          <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[26px] left-[calc(83.33%-52.5px)] text-[#00373e] text-[18px] text-center top-[4408px] tracking-[0.5px] translate-x-[-50%] w-[307px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            Live and recorded sessions with mental health professionals.
          </p>
          <div className="absolute content-stretch flex gap-[10px] h-[54px] items-center left-[calc(83.33%-52.5px)] px-[39px] py-[15px] top-[4546px] translate-x-[-50%]" data-name="Button">
            <div className="absolute bg-[#f39cac] inset-0 rounded-[100px]" />
            <p className="capitalize font-['Bricolage_Grotesque:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[20px] text-center text-nowrap text-white tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
              Explore
            </p>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[100px] top-[3649px]" data-name="Partners">
        <div className="absolute bg-white h-[158px] left-[100px] rounded-[60px] top-[3649px] w-[1240px]" />
        <div className="absolute inset-[44.8%_49.51%_54.62%_41.53%]" data-name="Company logo">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 129 49">
            <g id="Company logo">
              <g id="Vector">
                <path d={svgPaths.p2129f800} fill="black" />
                <path clipRule="evenodd" d={svgPaths.p5c84e80} fill="black" fillRule="evenodd" />
              </g>
            </g>
          </svg>
        </div>
        <div className="absolute flex flex-col font-['Bricolage_Grotesque:Medium',sans-serif] font-medium justify-center leading-[0] left-[calc(12.5%-30px)] text-[#00373e] text-[22px] text-nowrap top-[3728px] tracking-[0.5px] translate-y-[-50%]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          <p className="leading-[normal] whitespace-pre">Our Partners</p>
        </div>
        <div className="absolute inset-[44.78%_62.92%_54.63%_24.58%]" data-name="Company logo">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 180 49">
            <g id="Company logo">
              <g id="Vector">
                <path clipRule="evenodd" d={svgPaths.p26c52c00} fill="#54575A" fillRule="evenodd" />
                <path d={svgPaths.p7acc200} fill="#54575A" />
                <path d={svgPaths.p1cf68200} fill="#54575A" />
                <path clipRule="evenodd" d={svgPaths.p7e6ce80} fill="#54575A" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.pf39f00} fill="#54575A" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p3641c800} fill="#54575A" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p2795f580} fill="#54575A" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p2bdce700} fill="#54575A" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p39cb5100} fill="#54575A" fillRule="evenodd" />
                <path d={svgPaths.p18ddf400} fill="#54575A" />
                <path clipRule="evenodd" d={svgPaths.p162f2bf0} fill="#54575A" fillRule="evenodd" />
                <path d={svgPaths.p84ab100} fill="#54575A" />
              </g>
            </g>
          </svg>
        </div>
        <div className="absolute inset-[44.8%_35%_54.62%_54.93%]" data-name="Company logo">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 145 49">
            <g clipPath="url(#clip0_1_719)" id="Company logo">
              <g id="Vector">
                <path d={svgPaths.p590a800} fill="black" />
              </g>
            </g>
            <defs>
              <clipPath id="clip0_1_719">
                <rect fill="white" height="48.4099" width="145" />
              </clipPath>
            </defs>
          </svg>
        </div>
        <div className="absolute inset-[44.8%_24.17%_54.62%_69.44%]" data-name="Company logo">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 92 49">
            <g clipPath="url(#clip0_1_699)" id="Company logo">
              <g id="Vector">
                <path d={svgPaths.p3fb2280} fill="#212123" />
              </g>
            </g>
            <defs>
              <clipPath id="clip0_1_699">
                <rect fill="white" height="48.4099" width="92" />
              </clipPath>
            </defs>
          </svg>
        </div>
        <div className="absolute inset-[44.8%_11.74%_54.62%_80.28%]" data-name="Company logo">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 115 49">
            <g id="Company logo">
              <path d={svgPaths.p2a46b210} fill="var(--fill-0, #222222)" id="Vector" />
            </g>
          </svg>
        </div>
      </div>
      <div className="absolute contents left-[150px] top-[3072px]" data-name="Testimonials">
        <Text1 text="What Our Clients Are Saying" additionalClassNames="left-[calc(20.83%-150px)] top-[3191px]" />
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[34px] left-[150px] text-[#00373e] text-[22px] top-[3293px] tracking-[0.5px] w-[476px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Positive experiences from users who have benefited from therapy or wellness programs.
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Medium',sans-serif] font-medium leading-[normal] left-[150px] text-[#00373e] text-[14px] text-nowrap top-[3072px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          TESTIMONIALS
        </p>
        <div className="absolute contents left-[calc(50%+20px)] top-[3106px]" data-name="Testimonial 1">
          <div className="absolute bg-[#f9e6d0] left-[calc(50%+20px)] rounded-[60px] size-[393px] top-[3106px]" />
          <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[26px] left-[calc(50%+70px)] text-[#00373e] text-[20px] top-[3171px] tracking-[0.5px] w-[293px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>{`"Solus made it so easy to find the right therapist for me. The sessions have truly transformed my mindset, and I feel more in control of my emotions than ever before!"`}</p>
          <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[26px] left-[calc(50%+70px)] text-[#00373e] text-[20px] top-[3413px] tracking-[0.5px] w-[256px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            — Anna R., 32
          </p>
        </div>
        <div className="absolute contents left-[calc(83.33%-27px)] top-[3106px]" data-name="Testimonial 2">
          <div className="absolute bg-[#00373e] left-[calc(83.33%-27px)] rounded-[60px] size-[393px] top-[3106px]" />
          <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[26px] left-[calc(91.67%-86px)] text-[20px] text-white top-[3171px] tracking-[0.5px] w-[293px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>{`"I was struggling with stress and anxiety, but the mindfulness programs on Solus have helped me regain balance. I finally feel like I'm prioritizing my mental well-being."`}</p>
          <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[26px] left-[calc(91.67%-86px)] text-[20px] text-white top-[3413px] tracking-[0.5px] w-[256px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            — Mark S., 41
          </p>
        </div>
        <Wrapper1 additionalClassNames="absolute left-[calc(8.33%+104px)] top-[3445px]">
          <g id="Arrow right">
            <circle cx="27" cy="27" fill="var(--fill-0, #00373E)" id="Ellipse 4" r="27" />
            <path clipRule="evenodd" d={svgPaths.p18caa500} fill="var(--fill-0, white)" fillRule="evenodd" id="arrow" />
          </g>
        </Wrapper1>
        <div className="absolute flex items-center justify-center left-[150px] size-[54px] top-[3445px]">
          <div className="flex-none rotate-[180deg] scale-y-[-100%]">
            <Wrapper1 additionalClassNames="relative">
              <g id="Arrow left">
                <circle cx="27" cy="27" fill="var(--fill-0, white)" id="Ellipse 4" r="27" />
                <path clipRule="evenodd" d={svgPaths.p18caa500} fill="var(--fill-0, #00373E)" fillRule="evenodd" id="arrow" />
              </g>
            </Wrapper1>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[100px] top-[1643px]" data-name="Services">
        <Text text="Your Path to Well-being" additionalClassNames="top-[1742px]" />
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[34px] left-1/2 text-[#00373e] text-[22px] text-center top-[1824px] tracking-[0.5px] translate-x-[-50%] w-[476px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Discover expert guidance for a healthier mind and balanced life.
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Medium',sans-serif] font-medium leading-[normal] left-1/2 text-[#00373e] text-[14px] text-center text-nowrap top-[1643px] tracking-[0.5px] translate-x-[-50%] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          SERVICES
        </p>
        <div className="absolute contents left-[calc(50%+20px)] top-[1972px]" data-name="Service 2">
          <div className="absolute bg-white h-[455px] left-[calc(50%+20px)] rounded-[60px] top-[1972px] w-[600px]" />
          <Helper1 additionalClassNames="left-[calc(75%-19px)]" />
          <ButtonText1 text="Learn more" additionalClassNames="left-[calc(50%+80px)]" />
          <Text2 text="One-on-One Therapy" additionalClassNames="left-[calc(66.67%-160px)] top-[2095px] w-[283px]" />
          <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[26px] left-[calc(50%+80px)] text-[#00373e] text-[20px] top-[2178px] tracking-[0.5px] w-[312px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            Virtual and in-person therapy sessions with licensed professionals.
          </p>
        </div>
        <div className="absolute contents left-[100px] top-[1972px]" data-name="Service 1">
          <div className="absolute bg-[#f9e6d0] h-[455px] left-[100px] rounded-[60px] top-[1972px] w-[600px]" />
          <Helper1 additionalClassNames="left-[calc(25%+58px)]" />
          <div className="absolute flex flex-col font-['Bricolage_Grotesque:SemiBold',sans-serif] font-semibold justify-center leading-[0] left-[calc(20.83%-140px)] text-[#00373e] text-[40px] top-[2095px] tracking-[0.5px] translate-y-[-50%] w-[360px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            <p className="leading-[normal]">{`Mindfulness & Meditation`}</p>
          </div>
          <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[26px] left-[160px] text-[#00373e] text-[20px] top-[2178px] tracking-[0.5px] w-[295px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            Guided meditation sessions and stress management techniques.
          </p>
          <ButtonText1 text="Learn more" additionalClassNames="left-[160px]" />
        </div>
        <div className="absolute contents left-[100px] top-[2467px]" data-name="Service 3">
          <div className="absolute h-[455px] left-[100px] overflow-clip rounded-[60px] top-[2467px] w-[1240px]">
            <div className="absolute bg-white h-[455px] left-0 rounded-[60px] top-0 w-[1240px]" />
            <div className="absolute bg-[#d9d9d9] h-[455px] left-[725px] top-0 w-[510px]" data-name="illustration_6" />
          </div>
          <Text2 text="Wellness Coaching" additionalClassNames="left-[calc(25%-200px)] top-[2566px] w-[515px]" />
          <div className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[26px] left-[160px] text-[#00373e] text-[20px] top-[2625px] tracking-[0.5px] w-[617px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            <p className="mb-0">Personalized guidance to help you build healthier habits, manage stress, and achieve balance in all areas of your life.</p>
            <p className="mb-0">&nbsp;</p>
            <p>Our wellness coaches support you in creating sustainable routines for mental, emotional, and physical well-being.</p>
          </div>
          <ButtonText text="Learn more" additionalClassNames="top-[2790px]" />
        </div>
      </div>
      <div className="absolute contents left-[150px] top-[929px]" data-name="About">
        <div className="absolute contents left-[150px] top-[976px]">
          <Text1 text="We Help You Prioritize Your Mental Health" additionalClassNames="left-[calc(20.83%-150px)] top-[1123px]" />
          <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[34px] left-[150px] text-[#00373e] text-[22px] top-[1253px] tracking-[0.5px] w-[476px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            Browse therapists, book a session, and start your healing journey with trusted professionals.
          </p>
          <p className="absolute font-['Bricolage_Grotesque:Medium',sans-serif] font-medium leading-[normal] left-[150px] text-[#00373e] text-[14px] text-nowrap top-[976px] tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            HOW IT WORKS
          </p>
          <div className="absolute content-stretch flex gap-[10px] h-[54px] items-center left-[150px] px-[39px] py-[15px] top-[1392px]" data-name="Button">
            <div className="absolute bg-[#00373e] inset-0 rounded-[100px]" />
            <p className="capitalize font-['Bricolage_Grotesque:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[20px] text-center text-nowrap text-white tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
              Find a Therapist
            </p>
          </div>
        </div>
        <div className="absolute h-[564px] left-[calc(50%+20px)] overflow-clip top-[929px] w-[550px]">
          <div className="absolute bg-[#00373e] h-[564px] left-0 rounded-[60px] top-0 w-[550px]" />
        </div>
      </div>
      <div className="absolute h-[668px] left-[100px] overflow-clip rounded-[70px] top-[161px] w-[1240px]" data-name="Hero">
        <div className="absolute bg-[#f9e6d0] h-[668px] left-0 rounded-[70px] top-0 w-[1240px]" />
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-1/2 text-[#00373e] text-[24px] text-center top-[353px] tracking-[0.5px] translate-x-[-50%] w-[564px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Connect with licensed therapists, counselors, and wellness coaches to support your journey.
        </p>
        <div className="absolute content-stretch flex gap-[10px] h-[54px] items-center left-[calc(50%+0.5px)] px-[39px] py-[15px] top-[456px] translate-x-[-50%]" data-name="Button">
          <div className="absolute bg-[#00373e] inset-0 rounded-[100px]" />
          <p className="capitalize font-['Bricolage_Grotesque:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[20px] text-center text-nowrap text-white tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            Get Started
          </p>
        </div>
        <p className="absolute font-['Bricolage_Grotesque:Bold',sans-serif] font-bold leading-[normal] left-1/2 text-[#00373e] text-[70px] text-center top-[170px] tracking-[0.5px] translate-x-[-50%] w-[640px]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Support for Your Mental Well-being
        </p>
      </div>
      <div className="absolute contents left-[100px] text-[#00373e] text-nowrap top-[40px] tracking-[0.5px]" data-name="Navigation">
        <div className="absolute capitalize flex flex-col font-['Bricolage_Grotesque:Bold',sans-serif] font-bold justify-center leading-[0] left-[calc(50%-69px)] text-[50px] top-[85.5px] translate-y-[-50%]" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          <p className="leading-[91px] text-nowrap whitespace-pre">Solus</p>
        </div>
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[100px] text-[18px] top-[75px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Home
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[calc(8.33%+101px)] text-[18px] top-[75px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          About
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[calc(16.67%+104px)] text-[18px] top-[75px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Services
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[calc(66.67%-17px)] text-[18px] top-[75px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Therapists
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[calc(75%+26px)] text-[18px] top-[75px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Resources
        </p>
        <p className="absolute font-['Bricolage_Grotesque:Regular',sans-serif] font-normal leading-[normal] left-[calc(91.67%-50px)] text-[18px] top-[75px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Contact
        </p>
      </div>
    </div>
  );
}