const fs = require('fs');

let content = fs.readFileSync('src/pages/admin/EditCourse.tsx', 'utf8');

// Fix line 528 (Trạng thái)
content = content.replace(
  '<input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500">\n                  \n                </div>',
  '<select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500">\n                  <option value="draft">Bản nháp</option>\n                  <option value="published">Đã xuất bản</option>\n                </select>'
);

// Fix line 542 (Danh mục khoá học)
content = content.replace(
  '<input type="text" \n                  value={course.category || \'chuyen-ly-cap-2\'}\n                  onChange={(e) => setCourse({...course, category: e.target.value})}\n                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"\n                >\n                  \n                </div>',
  '<select \n                  value={course.category || \'chuyen-ly-cap-2\'}\n                  onChange={(e) => setCourse({...course, category: e.target.value})}\n                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"\n                >\n                  <option value="chuyen-ly-cap-2">Chuyên Lý Cấp 2</option>\n                  <option value="hsg-thpt">HSG THPT</option>\n                  <option value="hoc-tot-thpt">Học Tốt THPT</option>\n                  <option value="luyen-thi-dh">Luyện Thi ĐH</option>\n                </select>'
);

// Fix line 551 (Khóa học nổi bật)
content = content.replace(
  '<input type="text" \n                  value={course.is_featured || 0}\n                  onChange={(e) => setCourse({...course, is_featured: Number(e.target.value)})}\n                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"\n                >\n                  \n                </div>',
  '<select \n                  value={course.is_featured || 0}\n                  onChange={(e) => setCourse({...course, is_featured: Number(e.target.value)})}\n                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"\n                >\n                  <option value={1}>Có (Hiển thị trang chủ)</option>\n                  <option value={0}>Không</option>\n                </select>'
);

fs.writeFileSync('src/pages/admin/EditCourse.tsx', content);
