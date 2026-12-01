export type Locale = "en" | "fa";

export function toLocale(value: unknown): Locale {
  return value === "fa" ? "fa" : "en";
}

export function directionFor(locale: Locale) {
  return locale === "fa" ? "rtl" : "ltr";
}

export const numbers = {
  en: new Intl.NumberFormat("en"),
  fa: new Intl.NumberFormat("fa"),
};

const messages = {
  chooseForm: ["Choose a form", "انتخاب فرم"],
  tags: ["Tags", "برچسب"],
  projects: ["Projects", "پروژه"],
  invites: ["Team invites", "دعوت اعضا"],
  select: ["Select an option", "انتخاب کنید"],
  submitting: ["Submitting…", "در حال ارسال…"],
  tagTitle: ["Add a tag", "افزودن برچسب جدید"],
  tagApproach: ["Tier 1 · Schema-generated", "سطح ۱ · رندر خودکار"],
  tagApproachDescription: [
    "All fields are generated from the Zod schema.",
    "همه فیلدها از روی طرح‌واره Zod ساخته می‌شوند.",
  ],
  tagSubmit: ["Create tag", "ثبت برچسب"],
  tagName: ["Tag name", "نام برچسب"],
  tagNamePlaceholder: ["e.g. Follow-up", "مثلاً پیگیری"],
  tagSlug: ["Slug", "شناسه برچسب"],
  tagSlugDescription: [
    "A short identifier used in URLs.",
    "شناسه‌ای کوتاه برای استفاده در نشانی‌ها.",
  ],
  tagCategory: ["Category", "دسته‌بندی"],
  categoryGeneral: ["General", "عمومی"],
  categoryPriority: ["Priority", "اولویت"],
  categoryLocation: ["Location", "موقعیت"],
  tagActive: ["Active tag", "برچسب فعال"],
  tagActiveDescription: [
    "Active tags can be selected when categorizing.",
    "برچسب فعال هنگام دسته‌بندی قابل انتخاب است.",
  ],
  tagSuccess: ["Tag created.", "برچسب با موفقیت ثبت شد."],
  createProject: ["Create a project", "ایجاد پروژه"],
  editProject: ["Edit project", "ویرایش پروژه"],
  projectApproach: ["Tier 2 · Hybrid", "سطح ۲ · رندر ترکیبی"],
  projectApproachDescription: [
    "The schema generates most fields alongside a custom budget control.",
    "فیلدها خودکار ساخته می‌شوند و کنترل بودجه سفارشی است.",
  ],
  saveChanges: ["Save changes", "ذخیره تغییرات"],
  projectSubmit: ["Create project", "ثبت پروژه"],
  projectName: ["Project name", "نام پروژه"],
  projectNamePlaceholder: ["e.g. Website redesign", "مثلاً بازطراحی وب‌سایت"],
  projectStatus: ["Status", "وضعیت"],
  statusDraft: ["Draft", "پیش‌نویس"],
  statusActive: ["Active", "فعال"],
  statusArchived: ["Archived", "بایگانی‌شده"],
  projectWebsite: ["Website (optional)", "وب‌سایت (اختیاری)"],
  projectDescription: ["Description (optional)", "توضیحات (اختیاری)"],
  projectDescriptionPlaceholder: ["A short summary of the project", "خلاصه‌ای از هدف پروژه"],
  projectBudget: ["Project budget", "بودجه پروژه"],
  budgetUnit: ["million tomans", "میلیون تومان"],
  budgetPreset: ["Budget {number} million tomans", "بودجه {number} میلیون تومان"],
  budgetRange: [
    "Budget must be between {min} and {max} million tomans.",
    "بودجه باید بین {min} و {max} میلیون تومان باشد.",
  ],
  projectSuccess: ["Project saved.", "پروژه با موفقیت ذخیره شد."],
  inviteTitle: ["Invite team members", "دعوت اعضای جدید تیم"],
  inviteApproach: ["Tier 3 · Fully custom", "سطح ۳ · رندر کاملاً سفارشی"],
  inviteApproachDescription: [
    "JSX defines the fields, member list, and conditional welcome note.",
    "فیلدها، فهرست اعضا و پیام شرطی با JSX تعریف شده‌اند.",
  ],
  inviteSubmit: ["Send invites", "ارسال دعوت‌نامه‌ها"],
  inviteSuccess: ["Invites sent.", "دعوت‌نامه‌ها با موفقیت ارسال شدند."],
  changesPending: ["Unsaved changes", "تغییرات ذخیره‌نشده"],
  noChanges: ["No changes", "بدون تغییر"],
  reset: ["Reset", "بازنشانی"],
  teamName: ["Team name", "نام تیم"],
  teamNamePlaceholder: ["e.g. Design team", "مثلاً تیم طراحی"],
  defaultRole: ["Default role", "نقش پیش‌فرض"],
  members: ["Team members", "اعضای تیم"],
  member: ["Member {number}", "عضو {number}"],
  removeMember: ["Remove member {number}", "حذف عضو {number}"],
  addMember: ["Add member", "افزودن عضو"],
  email: ["Email", "ایمیل"],
  role: ["Role", "نقش"],
  viewer: ["Viewer", "بیننده"],
  editor: ["Editor", "ویرایشگر"],
  admin: ["Admin", "مدیر"],
  sendWelcome: ["Send a welcome email", "ارسال ایمیل خوشامدگویی"],
  welcomeNote: ["Welcome note (optional)", "پیام خوشامدگویی (اختیاری)"],
  welcomePlaceholder: ["Write a note to new members", "پیامی برای اعضای جدید بنویسید"],
  tagNameRequired: ["Enter a tag name.", "نام برچسب را وارد کنید."],
  tagSlugRequired: ["Enter a slug.", "شناسه برچسب را وارد کنید."],
  tagCategoryRequired: ["Choose a category.", "یک دسته‌بندی انتخاب کنید."],
  tagStateRequired: ["Set whether the tag is active.", "وضعیت برچسب را مشخص کنید."],
  projectNameRequired: ["Enter a project name.", "نام پروژه را وارد کنید."],
  projectStatusRequired: ["Choose a project status.", "وضعیت پروژه را انتخاب کنید."],
  projectUrlInvalid: [
    "Enter a full URL, such as https://example.com.",
    "نشانی وب را کامل وارد کنید، مانند https://example.com.",
  ],
  roleRequired: ["Choose a role.", "یک نقش انتخاب کنید."],
  emailInvalid: ["Enter a valid email address.", "یک نشانی ایمیل معتبر وارد کنید."],
  teamNameRequired: ["Enter a team name.", "نام تیم را وارد کنید."],
  memberRequired: ["Add at least one member.", "حداقل یک عضو اضافه کنید."],
  duplicateSlug: ["This slug is already in use.", "این شناسه قبلاً ثبت شده است."],
  duplicateProject: [
    "A project with this name already exists.",
    "پروژه‌ای با این نام از قبل وجود دارد.",
  ],
  projectUnavailable: [
    "Project creation is currently unavailable.",
    "در حال حاضر امکان ثبت پروژه جدید وجود ندارد.",
  ],
  memberAlreadyExists: ["This person is already on the team.", "این کاربر قبلاً عضو تیم است."],
  serverFallback: [
    "Something went wrong. Please try again.",
    "خطایی در ارتباط با سرور رخ داد. لطفاً دوباره تلاش کنید.",
  ],
} as const;

type MessageKey = keyof typeof messages;

export function translator(locale: Locale) {
  return (key: MessageKey, values?: Record<string, string>): string => {
    const message = messages[key][locale === "fa" ? 1 : 0];
    return values
      ? message.replace(/\{(\w+)\}/g, (token, key: string) => values[key] ?? token)
      : message;
  };
}

export const persianMessage = translator("fa");

// Demo errors are returned as strings. Render known messages in the current
// language and preserve other messages supplied by a backend.
const translatableErrors = [
  "tagNameRequired",
  "tagSlugRequired",
  "tagCategoryRequired",
  "tagStateRequired",
  "projectNameRequired",
  "projectStatusRequired",
  "projectUrlInvalid",
  "roleRequired",
  "emailInvalid",
  "teamNameRequired",
  "memberRequired",
  "duplicateSlug",
  "duplicateProject",
  "projectUnavailable",
  "memberAlreadyExists",
  "serverFallback",
] as const;

const englishErrors = new Map<string, string>(
  translatableErrors.map((key) => [messages[key][1], messages[key][0]]),
);

export function localizeError(locale: Locale, message: string) {
  return locale === "en" ? (englishErrors.get(message) ?? message) : message;
}
