export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#FAF8F6] pt-[72px]">
      <div className="container-saraline py-16 max-w-3xl mx-auto">
        <h1 className="font-display text-4xl font-medium text-[#171717] text-center">سياسة الخصوصية</h1>
        <p className="text-[#9B938A] text-center mt-2">آخر تحديث: يناير 2025</p>

        <div className="mt-12 space-y-8">
          {[
            {
              title: 'جمع المعلومات',
              content: 'نقوم بجمع المعلومات التي تقدمينها لنا مباشرة عند إنشاء حساب أو إجراء عملية شراء. تشمل هذه المعلومات اسمكِ، بريدكِ الإلكتروني، رقم الهاتف، وعنوان التوصيل.',
            },
            {
              title: 'استخدام المعلومات',
              content: 'نستخدم معلوماتكِ لمعالجة طلباتكِ، والتواصل معكِ بخصوص طلباتكِ، وإرسال العروض والتحديثات (مع إمكانية إلغاء الاشتراك في أي وقت).',
            },
            {
              title: 'حماية المعلومات',
              content: 'نستخدم تقنيات تشفير متقدمة لحماية بياناتكِ الشخصية. لا نشارك معلوماتكِ مع أي طرف ثالث إلا لأغراض التوصيل.',
            },
            {
              title: 'ملفات تعريف الارتباط',
              content: 'نستخدم ملفات تعريف الارتباط لتحسين تجربة التسوق وتذكر تفضيلاتكِ. يمكنكِ تعطيلها من إعدادات المتصفح.',
            },
            {
              title: 'حقوقكِ',
              content: 'لديكِ الحق في الوصول إلى معلوماتكِ الشخصية وتصحيحها أو حذفها. تواصلي معنا على info@saraline.ps لأي طلب.',
            },
          ].map((section, i) => (
            <div key={i}>
              <h2 className="font-display text-xl font-medium text-[#171717] mb-3">{section.title}</h2>
              <p className="text-[#9B938A] leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
