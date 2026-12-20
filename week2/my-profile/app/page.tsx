export default function Home() {
  return (
    <div className="container">
      {/* ส่วนหัว */}
      <header className="header">
        <div>เว็บแนะนำตัว</div>
      </header>

      {/* เนื้อหา */}
      <main className="main">
        {/* รูปซ้าย */}
        <div className="profile-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.jpg" alt="Profile Image" width={200} height={200} />
        </div>

        {/* ข้อความฝั่งกรอบประวัติ */}
        <div className="profile">
          {/* ชื่อ-นามสกุล รหัสนิสิต */}
          <div className="name">ชื่อ: นางสาวอารยา พรมมาสุข</div>
          <p>รหัสนิสิต: 6721652871</p>

          {/* ประวัติย่อ */}
          <ul>
            <li>สาขา: เทคโนโลยีสารสนเทศ</li>
            <li>ความสนใจ: ภาษาและการออกแบบเว็บไซต์</li>
            <li>ทักษะ: HTML, CSS, TypeScript, Next.js</li>
          </ul>
        </div>
      </main>

      {/* ข้อ 4: ส่วนท้าย */}
      <footer className="footer">
        <div>ท้ายเว็บ</div>
      </footer>
    </div>
  );
}
