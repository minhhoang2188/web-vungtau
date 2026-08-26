const fs = require('fs');

let content = fs.readFileSync('src/pages/admin/EditCourse.tsx', 'utf8');

content = content.replace(
  /<input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500">\n\s*<\/div>/,
  '<select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"><option value="draft">Bản nháp</option><option value="published">Đã xuất bản</option></select></div>'
);

content = content.replace(
  /<input type="text" \s*value={course\.category \|\| 'chuyen-ly-cap-2'}\s*onChange={\(e\) => setCourse\(\{\.\.\.course, category: e\.target\.value\}\)}\s*className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"\s*>\s*<\/div>/g,
  '<select value={course.category || "chuyen-ly-cap-2"} onChange={(e) => setCourse({...course, category: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"><option value="chuyen-ly-cap-2">Chuyên Lý Cấp 2</option><option value="hsg-thpt">HSG THPT</option><option value="hoc-tot-thpt">Học Tốt THPT</option><option value="luyen-thi-dh">Luyện Thi ĐH</option></select></div>'
);

content = content.replace(
  /<input type="text" \s*value={course\.is_featured \|\| 0}\s*onChange={\(e\) => setCourse\(\{\.\.\.course, is_featured: Number\(e\.target\.value\)\}\)}\s*className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"\s*>\s*<\/div>/g,
  '<select value={course.is_featured || 0} onChange={(e) => setCourse({...course, is_featured: Number(e.target.value)})} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"><option value={1}>Có (Hiển thị trang chủ)</option><option value={0}>Không</option></select></div>'
);

fs.writeFileSync('src/pages/admin/EditCourse.tsx', content);
