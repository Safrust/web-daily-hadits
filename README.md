# 🕌 Daily Hadith - Website Hadits Harian

Website hadits harian yang menampilkan hadits berbeda setiap hari dengan fitur autentikasi dan admin dashboard.

## 📋 Fitur

- ✅ **Hadits Harian**: Tampilan hadits yang berubah otomatis setiap hari
- ✅ **User Authentication**: Sistem login dan registrasi untuk user
- ✅ **Admin Dashboard**: Panel admin untuk mengelola hadits
- ✅ **Responsive Design**: Tampilan yang optimal di semua perangkat
- ✅ **Modern UI**: Desain menggunakan Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **Database**: SQLite dengan Prisma ORM
- **Icons**: React Icons

## 🚀 Cara Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/Safrust/web-daily-hadits.git
cd web-daily-hadits
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Database

```bash
# Generate Prisma Client
npx prisma generate

# Migrate database
npx prisma migrate dev --name init

# (Opsional) Buka Prisma Studio untuk melihat database
npx prisma studio
```

### 4. Setup Environment Variables

Salin file `.env.example` menjadi `.env` dan sesuaikan:

```bash
cp .env.example .env
```

Edit file `.env`:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="ganti-dengan-secret-key-random"
ADMIN_EMAIL="admin@hadits.com"
ADMIN_PASSWORD="admin123"
```

### 5. Buat Admin User (First Time Setup)

Jalankan script berikut atau daftar manual melalui halaman register, lalu ubah role di database:

```bash
# Buka Prisma Studio
npx prisma studio

# Atau gunakan Node.js script untuk membuat admin
node scripts/create-admin.js
```

### 6. Jalankan Development Server

```bash
npm run dev
```

Buka browser dan akses [http://localhost:3000](http://localhost:3000)

## 📁 Struktur Project

```
web-daily-hadits/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/   # NextAuth configuration
│   │   ├── hadith/               # Hadith API endpoints
│   │   └── register/             # Registration endpoint
│   ├── admin/                    # Admin dashboard
│   ├── login/                    # Login page
│   ├── register/                 # Register page
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   └── globals.css              # Global styles
├── components/
│   ├── Navbar.tsx               # Navigation component
│   └── HadithCard.tsx           # Hadith display component
├── prisma/
│   └── schema.prisma            # Database schema
├── types/
│   └── next-auth.d.ts           # NextAuth type definitions
└── public/                      # Static files
```

## 👤 Default Admin Login

Setelah membuat admin user, gunakan kredensial ini untuk login:

- **Email**: admin@hadits.com
- **Password**: admin123

**⚠️ PENTING**: Ganti password default setelah login pertama kali!

## 🎨 Cara Menggunakan

### Sebagai User:

1. Buka website
2. Lihat hadits harian di halaman utama
3. Register/Login untuk akses penuh

### Sebagai Admin:

1. Login dengan akun admin
2. Akses menu "Admin Dashboard"
3. Tambah, edit, atau hapus hadits
4. Setiap hadits di-assign ke hari tertentu (1-366)

## 📊 Database Schema

### User Model

- `id`: Unique identifier
- `email`: Email address (unique)
- `name`: User name
- `password`: Hashed password
- `role`: "user" atau "admin"

### Hadith Model

- `id`: Unique identifier
- `arabic`: Teks Arab hadits
- `translation`: Terjemahan Indonesia
- `narrator`: Nama perawi
- `source`: Sumber hadits (kitab)
- `category`: Kategori (opsional)
- `dayOfYear`: Hari ke berapa (1-366)

## 🔐 Security Notes

- Password di-hash menggunakan bcryptjs
- Session menggunakan JWT dari NextAuth
- API routes dilindungi dengan authentication middleware
- Admin-only routes hanya bisa diakses oleh role admin

## 📝 API Endpoints

### Authentication

- `POST /api/register` - Register user baru
- `POST /api/auth/signin` - Login
- `POST /api/auth/signout` - Logout

### Hadith Management (Admin Only)

- `GET /api/hadith` - Get all hadiths
- `POST /api/hadith` - Create new hadith
- `PUT /api/hadith` - Update hadith
- `DELETE /api/hadith?id={id}` - Delete hadith

### Public

- `GET /api/hadith/daily` - Get today's hadith

## 🚀 Deployment

### Deploy ke Vercel (Recommended)

1. Push code ke GitHub
2. Import project di [Vercel](https://vercel.com)
3. Tambahkan environment variables
4. Deploy!

### Environment Variables untuk Production:

```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-very-secure-random-secret"
```

**Note**: Untuk production, pertimbangkan menggunakan PostgreSQL atau MySQL instead of SQLite.

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the project
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 📧 Contact

Safrust - [@Safrust](https://github.com/Safrust)

Project Link: [https://github.com/Safrust/web-daily-hadits](https://github.com/Safrust/web-daily-hadits)

## 🙏 Acknowledgments

- Data hadits dari berbagai sumber terpercaya
- Inspiration dari website hadits harian lainnya
- Community feedback dan contributions

---

**Dibuat dengan ❤️ untuk berbagi ilmu dan keberkahan setiap hari**
