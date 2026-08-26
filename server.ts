import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory data for courses
  let courses = [
    {
      id: 1,
      title: 'Chuyên Đề Hạt Nhân',
      teacher: 'Thầy Lê Trung Tiến',
      description: 'Khóa học chuyên sâu về Vật lý Hạt nhân dành cho học sinh lớp 12...',
      category: 'featured',
      is_featured: 1,
      button_text: 'Tìm hiểu thêm',
      img_title: 'VẬT LÍ',
      img_number: '12',
      img_sub: 'CHƯƠNG HẠT NHÂN'
    },
    {
      id: 2,
      title: 'Chuyên Đề Dao Động Cơ',
      teacher: 'Thầy Lê Trung Tiến',
      description: 'Khóa học trọng tâm giúp học sinh chinh phục hoàn toàn phần Dao Động Cơ...',
      category: 'featured',
      is_featured: 1,
      button_text: 'Tìm hiểu thêm',
      img_title: 'VẬT LÍ',
      img_number: '12',
      img_sub: 'DAO ĐỘNG CƠ'
    },
    {
      id: 3,
      title: 'Lớp 10 Chuyên Lý: Động Học và Động Lực Học',
      teacher: 'Thầy Lê Trung Tiến',
      description: '',
      category: 'all',
      is_featured: 0,
      button_text: 'Xem chi tiết',
      img_title: 'HSG VẬT LÍ 10',
      img_number: '',
      img_sub: 'ĐỘNG HỌC & ĐỘNG LỰC HỌC'
    },
    {
      id: 4,
      title: 'Chuyên Đề Quang Học Cơ Bản',
      teacher: 'Thầy Lê Trung Tiến',
      description: 'Lộ trình bồi dưỡng chuyên sâu phần quang học dành cho học sinh chuẩn bị thi vào khối chuyên Lý...',
      category: 'chuyen-ly-cap-2',
      is_featured: 0,
      button_text: 'Ghi danh ngay',
      img_title: 'CHUYÊN LÝ 9',
      img_number: '',
      img_sub: 'QUANG HỌC'
    },
    {
      id: 5,
      title: 'Bồi Dưỡng HSG Vật Lí 11 - Điện Từ Học',
      teacher: 'Thầy Lê Trung Tiến',
      description: 'Dành cho học sinh giỏi lớp 11, đi sâu vào từ trường, cảm ứng điện từ...',
      category: 'hsg-thpt',
      is_featured: 0,
      button_text: 'Xem chi tiết',
      img_title: 'BỒI DƯỠNG HSG',
      img_number: '',
      img_sub: 'ĐIỆN TỪ HỌC 11'
    }
  ];

  let nextCourseId = 6;

  // In-memory data for settings
  let settings = {
    hero_subtitle: 'Welcome to',
    hero_title: 'VẬT LÝ THẦY TIẾN',
    hero_slogan: '- Đam mê để thành công -',
    hero_bullets: '["15 năm kinh nghiệm","Luyện thi vào trường Chuyên","Luyện thi Học sinh Giỏi","Luyện thi đại học"]',
    contact_address_1: '38 - 42 Thanh Long, Hải Châu, Đà Nẵng',
    contact_address_2: '110 Nguyễn Lương Bằng, Liên Chiểu, Đà Nẵng',
    contact_fanpage: 'Trung Tâm Bồi Dưỡng HSG Trung Tiến',
    contact_hotline: '0901.959.959'
  };

  // API Routes
  const apiRouter = express.Router();

  // Settings API
  apiRouter.get('/settings.php', (req, res) => {
    res.json({ status: "success", data: settings });
  });

  apiRouter.post('/settings.php', (req, res) => {
    settings = { ...settings, ...req.body };
    res.json({ status: "success", message: "Cập nhật cấu hình thành công" });
  });

  // Login API
  apiRouter.post('/login.php', (req, res) => {
    const { email, phone, password } = req.body;
    
    const user = users.find(u => 
      ((email && u.email === email) || (phone && u.phone === phone)) && 
      u.password === password
    );

    // Default admin fallback
    if (
      !user && 
      ((email === 'admin@tienphysics.edu.vn' || email === 'admin@gmail.com' || email === 'admin') && password === '123456')
    ) {
      return res.json({
        status: "success",
        message: "Đăng nhập thành công",
        token: "admin_token_mock",
        user: { id: 0, name: "Admin", email: "admin@tienphysics.edu.vn" }
      });
    }

    if (user) {
      if (user.status !== 'Hoạt động') {
        return res.status(403).json({ status: 'error', message: 'Tài khoản đã bị khoá' });
      }
      return res.json({
        status: "success",
        message: "Đăng nhập thành công",
        token: Buffer.from(`${user.id}_${Date.now()}`).toString('base64'),
        user: { id: user.id, name: user.name, email: user.email }
      });
    }

    res.status(401).json({ status: 'error', message: 'Sai thông tin đăng nhập' });
  });

  // Users In-Memory Data
  let users = [
    { id: 1, name: "Nguyễn Văn A", email: "nguyenvana@gmail.com", phone: "0901234567", password: "123456", courses: [1, 2], joinDate: "15/08/2026", status: "Hoạt động" },
    { id: 2, name: "Trần Thị B", email: "tranthib@gmail.com", phone: "0912345678", password: "123456", courses: [3], joinDate: "10/08/2026", status: "Hoạt động" },
    { id: 3, name: "Lê Văn C", email: "levanc@gmail.com", phone: "0923456789", password: "123456", courses: [1, 3, 4, 5], joinDate: "05/08/2026", status: "Hoạt động" },
    { id: 4, name: "Phạm Văn D", email: "phamvand@gmail.com", phone: "0934567890", password: "123456", courses: [], joinDate: "01/08/2026", status: "Bị khoá" },
    { id: 5, name: "Hoàng Thị E", email: "hoangthie@gmail.com", phone: "0945678901", password: "123456", courses: [2, 4, 5], joinDate: "20/07/2026", status: "Hoạt động" },
  ];
  let nextUserId = 6;

  // Users API
  apiRouter.get('/users.php', (req, res) => {
    if (req.query.id) {
      const id = parseInt(req.query.id as string, 10);
      const user = users.find(u => u.id === id);
      if (user) {
        res.json({ status: "success", data: user });
      } else {
        res.status(404).json({ status: "error", message: "Không tìm thấy học viên" });
      }
    } else {
      res.json({ status: "success", data: [...users].sort((a, b) => b.id - a.id) });
    }
  });

  apiRouter.post('/users.php', (req, res) => {
    const data = req.body;
    const now = new Date();
    const joinDateStr = `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear()}`;
    const newUser = {
      id: nextUserId++,
      name: data.name || '',
      email: data.email || '',
      phone: data.phone || '',
      password: data.password || '',
      courses: data.courses || [],
      joinDate: joinDateStr,
      status: "Hoạt động"
    };
    users.push(newUser);
    res.json({ status: "success", message: "Thêm học viên thành công", id: newUser.id });
  });

  apiRouter.put('/users.php', (req, res) => {
    const id = parseInt(req.query.id as string, 10);
    if (!id) return res.status(400).json({ status: "error", message: "Thiếu ID học viên" });
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return res.status(404).json({ status: "error", message: "Không tìm thấy học viên" });
    
    if (req.query.action === 'toggle_status') {
      users[index].status = users[index].status === 'Hoạt động' ? 'Bị khoá' : 'Hoạt động';
      return res.json({ status: "success", message: "Đã cập nhật trạng thái" });
    }

    const data = req.body;
    users[index] = {
      ...users[index],
      name: data.name ?? users[index].name,
      email: data.email ?? users[index].email,
      phone: data.phone ?? users[index].phone,
      password: data.password ? data.password : users[index].password,
      courses: data.courses ?? users[index].courses
    };
    res.json({ status: "success", message: "Cập nhật thành công" });
  });

  apiRouter.delete('/users.php', (req, res) => {
    const id = parseInt(req.query.id as string, 10);
    if (!id) return res.status(400).json({ status: "error", message: "Thiếu ID học viên" });
    users = users.filter(u => u.id !== id);
    res.json({ status: "success", message: "Xoá thành công" });
  });

  // Courses API
  apiRouter.get('/courses.php', (req, res) => {
    if (req.query.id) {
      const id = parseInt(req.query.id as string, 10);
      const course = courses.find(c => c.id === id);
      if (course) {
        res.json({ status: "success", data: course });
      } else {
        res.status(404).json({ status: "error", message: "Không tìm thấy khoá học" });
      }
    } else {
      let result = [...courses];
      if (req.query.category) {
        result = result.filter(c => c.category === req.query.category);
      }
      if (req.query.is_featured !== undefined) {
        const isFeat = parseInt(req.query.is_featured as string, 10);
        result = result.filter(c => c.is_featured === isFeat);
      }
      // order by id DESC as in the PHP script
      result.sort((a, b) => b.id - a.id);
      res.json({ status: "success", data: result });
    }
  });

  apiRouter.post('/courses.php', (req, res) => {
    const data = req.body;
    const newCourse = {
      id: nextCourseId++,
      title: data.title || '',
      teacher: data.teacher || 'Thầy Lê Trung Tiến',
      description: data.description || '',
      category: data.category || 'all',
      is_featured: data.is_featured || 0,
      button_text: data.button_text || 'Xem chi tiết',
      img_title: data.img_title || '',
      img_number: data.img_number || '',
      img_sub: data.img_sub || ''
    };
    courses.push(newCourse);
    res.json({ status: "success", message: "Thêm khoá học thành công", id: newCourse.id });
  });

  apiRouter.put('/courses.php', (req, res) => {
    const id = parseInt(req.query.id as string, 10);
    if (!id) {
      return res.status(400).json({ status: "error", message: "Thiếu ID khoá học" });
    }
    const index = courses.findIndex(c => c.id === id);
    if (index !== -1) {
      const data = req.body;
      courses[index] = {
        ...courses[index],
        title: data.title || '',
        teacher: data.teacher || 'Thầy Lê Trung Tiến',
        description: data.description || '',
        category: data.category || 'all',
        is_featured: data.is_featured || 0,
        button_text: data.button_text || 'Xem chi tiết',
        img_title: data.img_title || '',
        img_number: data.img_number || '',
        img_sub: data.img_sub || ''
      };
      res.json({ status: "success", message: "Cập nhật thành công" });
    } else {
      res.status(404).json({ status: "error", message: "Không tìm thấy khoá học" });
    }
  });

  apiRouter.delete('/courses.php', (req, res) => {
    const id = parseInt(req.query.id as string, 10);
    if (!id) {
      return res.status(400).json({ status: "error", message: "Thiếu ID khoá học" });
    }
    courses = courses.filter(c => c.id !== id);
    res.json({ status: "success", message: "Xoá thành công" });
  });

  app.use('/api/v1', apiRouter);

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // In express 4:
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
