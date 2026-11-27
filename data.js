// DỮ LIỆU MẪU KHỐI 12 (80 HỌC SINH: 12A1: 26, 12A2: 27, 12A3: 27) - NĂM HỌC 2026-2027
// Giáo viên có thể sửa trực tiếp danh sách trên giao diện web hoặc cập nhật file này trên GitHub.

const APP_CONFIG = {
  schoolName: "Trường Phổ thông Năng khiếu Thể thao Đồng Nai",
  schoolYear: "2026 – 2027",
  currentWeek: "Tuần 12 (16/11 – 21/11/2026)",
  baseScore: 100,
  warningThreshold: 80,
  adminPin: "1234", // Mã PIN mặc định cho GVCN / Ban Cán sự (nên đổi khi triển khai thật)
  classes: ["12A1", "12A2", "12A3"]
};

const SCORE_RULES = {
  bonus: [
    { id: "b_cc", pillar: "Nghỉ học", label: "Chuyên cần đủ 100% số tiết tuần", points: 5 },
    { id: "b_nq_tot", pillar: "Nội quy", label: "Thực hiện tốt nội quy, đồng phục, trực nhật", points: 3 },
    { id: "b_nq_chuoi", pillar: "Nội quy", label: "Thưởng chuỗi 3 tuần liên tiếp không vi phạm", points: 5 },
    { id: "b_ht_pb", pillar: "Học tập", label: "Tích cực phát biểu xây dựng bài", points: 2 },
    { id: "b_ht_gioi", pillar: "Học tập", label: "Đạt điểm kiểm tra >= 8,0", points: 3 },
    { id: "b_ht_kem", pillar: "Học tập", label: "Hỗ trợ, gửi bài ôn TN THPT cho bạn đi tập huấn", points: 5 }
  ],
  penalty: [
    { id: "p_tre", pillar: "Nghỉ học", label: "Đi học trễ", points: 3 },
    { id: "p_kp", pillar: "Nghỉ học", label: "Nghỉ học không phép / Bỏ tiết", points: 10 },
    { id: "p_p_nhieu", pillar: "Nghỉ học", label: "Nghỉ có phép quá 2 buổi/tuần", points: 1 },
    { id: "p_nq_nhe", pillar: "Nội quy", label: "Lỗi nội quy nhẹ (đồng phục, quên thẻ, trực nhật muộn)", points: 2 },
    { id: "p_nq_nang", pillar: "Nội quy", label: "Lỗi nội quy nặng (điện thoại, mất trật tự, vô lễ)", points: 5 },
    { id: "p_ht_bt", pillar: "Học tập", label: "Không làm bài tập về nhà / không ghi chép bài", points: 3 }
  ]
};

const INITIAL_STUDENTS = [
  {
    "id": "12A1-01",
    "name": "Trần Thị Cường",
    "className": "12A1",
    "team": 1,
    "sport": "Bơi lội",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A1-02",
    "name": "Huỳnh Ngọc Hương",
    "className": "12A1",
    "team": 2,
    "sport": "Võ thuật",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A1-03",
    "name": "Đặng Tuấn My",
    "className": "12A1",
    "team": 3,
    "sport": "Bắn cung",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A1-04",
    "name": "Ngô Quốc Phúc",
    "className": "12A1",
    "team": 4,
    "sport": "Bóng rổ",
    "attendance": "training",
    "needMaterials": true,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 3,
    "bonus": 0,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "16/11/2026 07:30",
        "by": "GVCN",
        "pillar": "Nghỉ học",
        "desc": "Vắng tập huấn giải trẻ quốc gia (có QĐ - miễn trừ)",
        "delta": 0
      }
    ]
  },
  {
    "id": "12A1-05",
    "name": "Trần Phương Tiến",
    "className": "12A1",
    "team": 1,
    "sport": "Bơi lội",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 10,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "18/11/2026 11:30",
        "by": "GVCN",
        "pillar": "Học tập",
        "desc": "Hỗ trợ soạn bài ôn TN THPT cho bạn đi tập huấn",
        "delta": 5
      },
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A1-06",
    "name": "Huỳnh Hoàng Bình",
    "className": "12A1",
    "team": 2,
    "sport": "Võ thuật",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A1-07",
    "name": "Đặng Anh Huy",
    "className": "12A1",
    "team": 3,
    "sport": "Bắn cung",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 2,
    "penalty": 3,
    "streak": 0,
    "logs": [
      {
        "time": "17/11/2026 07:08",
        "by": "Tổ trưởng",
        "pillar": "Nghỉ học",
        "desc": "Đi học trễ 8 phút",
        "delta": -3
      },
      {
        "time": "19/11/2026 14:20",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài",
        "delta": 2
      }
    ]
  },
  {
    "id": "12A1-08",
    "name": "Ngô Thị Minh",
    "className": "12A1",
    "team": 4,
    "sport": "Bóng rổ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A1-09",
    "name": "Trần Ngọc Phong",
    "className": "12A1",
    "team": 1,
    "sport": "Bơi lội",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A1-10",
    "name": "Huỳnh Tuấn Thư",
    "className": "12A1",
    "team": 2,
    "sport": "Võ thuật",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 10,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "18/11/2026 11:30",
        "by": "GVCN",
        "pillar": "Học tập",
        "desc": "Hỗ trợ soạn bài ôn TN THPT cho bạn đi tập huấn",
        "delta": 5
      },
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A1-11",
    "name": "Đặng Quốc An",
    "className": "12A1",
    "team": 3,
    "sport": "Bắn cung",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A1-12",
    "name": "Ngô Phương Hiếu",
    "className": "12A1",
    "team": 4,
    "sport": "Bóng rổ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A1-13",
    "name": "Trần Hoàng Mai",
    "className": "12A1",
    "team": 1,
    "sport": "Bơi lội",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A1-14",
    "name": "Huỳnh Anh Phát",
    "className": "12A1",
    "team": 2,
    "sport": "Võ thuật",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 2,
    "penalty": 3,
    "streak": 0,
    "logs": [
      {
        "time": "17/11/2026 07:08",
        "by": "Tổ trưởng",
        "pillar": "Nghỉ học",
        "desc": "Đi học trễ 8 phút",
        "delta": -3
      },
      {
        "time": "19/11/2026 14:20",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài",
        "delta": 2
      }
    ]
  },
  {
    "id": "12A1-15",
    "name": "Đặng Thị Thịnh",
    "className": "12A1",
    "team": 3,
    "sport": "Bắn cung",
    "attendance": "training",
    "needMaterials": true,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 3,
    "bonus": 0,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "16/11/2026 07:30",
        "by": "GVCN",
        "pillar": "Nghỉ học",
        "desc": "Vắng tập huấn giải trẻ quốc gia (có QĐ - miễn trừ)",
        "delta": 0
      }
    ]
  },
  {
    "id": "12A1-16",
    "name": "Ngô Ngọc Vy",
    "className": "12A1",
    "team": 4,
    "sport": "Bóng rổ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A1-17",
    "name": "Trần Tuấn Hào",
    "className": "12A1",
    "team": 1,
    "sport": "Bơi lội",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A1-18",
    "name": "Huỳnh Quốc Long",
    "className": "12A1",
    "team": 2,
    "sport": "Võ thuật",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A1-19",
    "name": "Đặng Phương Oanh",
    "className": "12A1",
    "team": 3,
    "sport": "Bắn cung",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A1-20",
    "name": "Ngô Hoàng Thảo",
    "className": "12A1",
    "team": 4,
    "sport": "Bóng rổ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 10,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "18/11/2026 11:30",
        "by": "GVCN",
        "pillar": "Học tập",
        "desc": "Hỗ trợ soạn bài ôn TN THPT cho bạn đi tập huấn",
        "delta": 5
      },
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A1-21",
    "name": "Trần Anh Vinh",
    "className": "12A1",
    "team": 1,
    "sport": "Bơi lội",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A1-22",
    "name": "Huỳnh Thị Hải",
    "className": "12A1",
    "team": 2,
    "sport": "Võ thuật",
    "attendance": "unexcused",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 1,
    "trainingDays": 0,
    "bonus": 0,
    "penalty": 22,
    "streak": 0,
    "logs": [
      {
        "time": "18/11/2026 07:20",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nghỉ học",
        "desc": "Nghỉ học không phép buổi sáng",
        "delta": -10
      },
      {
        "time": "19/11/2026 10:15",
        "by": "Tổ trưởng",
        "pillar": "Nội quy",
        "desc": "Dùng điện thoại trong giờ & quên thẻ HS",
        "delta": -12
      }
    ]
  },
  {
    "id": "12A1-23",
    "name": "Đặng Ngọc Linh",
    "className": "12A1",
    "team": 3,
    "sport": "Bắn cung",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A1-24",
    "name": "Ngô Tuấn Nhi",
    "className": "12A1",
    "team": 4,
    "sport": "Bóng rổ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A1-25",
    "name": "Trần Quốc Tân",
    "className": "12A1",
    "team": 1,
    "sport": "Bơi lội",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 10,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "18/11/2026 11:30",
        "by": "GVCN",
        "pillar": "Học tập",
        "desc": "Hỗ trợ soạn bài ôn TN THPT cho bạn đi tập huấn",
        "delta": 5
      },
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A1-26",
    "name": "Huỳnh Phương Uyên",
    "className": "12A1",
    "team": 2,
    "sport": "Võ thuật",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A2-01",
    "name": "Lý Quốc An",
    "className": "12A2",
    "team": 1,
    "sport": "Võ thuật",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A2-02",
    "name": "Phạm Phương Hiếu",
    "className": "12A2",
    "team": 2,
    "sport": "Bắn cung",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A2-03",
    "name": "Vũ Hoàng Mai",
    "className": "12A2",
    "team": 3,
    "sport": "Bóng rổ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A2-04",
    "name": "Đỗ Anh Phát",
    "className": "12A2",
    "team": 4,
    "sport": "Bơi lội",
    "attendance": "training",
    "needMaterials": true,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 3,
    "bonus": 0,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "16/11/2026 07:30",
        "by": "GVCN",
        "pillar": "Nghỉ học",
        "desc": "Vắng tập huấn giải trẻ quốc gia (có QĐ - miễn trừ)",
        "delta": 0
      }
    ]
  },
  {
    "id": "12A2-05",
    "name": "Lý Thị Thịnh",
    "className": "12A2",
    "team": 1,
    "sport": "Võ thuật",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 10,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "18/11/2026 11:30",
        "by": "GVCN",
        "pillar": "Học tập",
        "desc": "Hỗ trợ soạn bài ôn TN THPT cho bạn đi tập huấn",
        "delta": 5
      },
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A2-06",
    "name": "Phạm Ngọc Vy",
    "className": "12A2",
    "team": 2,
    "sport": "Bắn cung",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A2-07",
    "name": "Vũ Tuấn Hào",
    "className": "12A2",
    "team": 3,
    "sport": "Bóng rổ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 2,
    "penalty": 3,
    "streak": 0,
    "logs": [
      {
        "time": "17/11/2026 07:08",
        "by": "Tổ trưởng",
        "pillar": "Nghỉ học",
        "desc": "Đi học trễ 8 phút",
        "delta": -3
      },
      {
        "time": "19/11/2026 14:20",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài",
        "delta": 2
      }
    ]
  },
  {
    "id": "12A2-08",
    "name": "Đỗ Quốc Long",
    "className": "12A2",
    "team": 4,
    "sport": "Bơi lội",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A2-09",
    "name": "Lý Phương Oanh",
    "className": "12A2",
    "team": 1,
    "sport": "Võ thuật",
    "attendance": "excused",
    "needMaterials": false,
    "absentExcused": 1,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 0,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "17/11/2026 07:15",
        "by": "Tổ trưởng",
        "pillar": "Nghỉ học",
        "desc": "Nghỉ có phép (gia đình xin phép)",
        "delta": 0
      }
    ]
  },
  {
    "id": "12A2-10",
    "name": "Phạm Hoàng Thảo",
    "className": "12A2",
    "team": 2,
    "sport": "Bắn cung",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 10,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "18/11/2026 11:30",
        "by": "GVCN",
        "pillar": "Học tập",
        "desc": "Hỗ trợ soạn bài ôn TN THPT cho bạn đi tập huấn",
        "delta": 5
      },
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A2-11",
    "name": "Vũ Anh Vinh",
    "className": "12A2",
    "team": 3,
    "sport": "Bóng rổ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A2-12",
    "name": "Đỗ Thị Hải",
    "className": "12A2",
    "team": 4,
    "sport": "Bơi lội",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A2-13",
    "name": "Lý Ngọc Linh",
    "className": "12A2",
    "team": 1,
    "sport": "Võ thuật",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A2-14",
    "name": "Phạm Tuấn Nhi",
    "className": "12A2",
    "team": 2,
    "sport": "Bắn cung",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 2,
    "penalty": 3,
    "streak": 0,
    "logs": [
      {
        "time": "17/11/2026 07:08",
        "by": "Tổ trưởng",
        "pillar": "Nghỉ học",
        "desc": "Đi học trễ 8 phút",
        "delta": -3
      },
      {
        "time": "19/11/2026 14:20",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài",
        "delta": 2
      }
    ]
  },
  {
    "id": "12A2-15",
    "name": "Vũ Quốc Tân",
    "className": "12A2",
    "team": 3,
    "sport": "Bóng rổ",
    "attendance": "training",
    "needMaterials": true,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 3,
    "bonus": 0,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "16/11/2026 07:30",
        "by": "GVCN",
        "pillar": "Nghỉ học",
        "desc": "Vắng tập huấn giải trẻ quốc gia (có QĐ - miễn trừ)",
        "delta": 0
      }
    ]
  },
  {
    "id": "12A2-16",
    "name": "Đỗ Phương Uyên",
    "className": "12A2",
    "team": 4,
    "sport": "Bơi lội",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A2-17",
    "name": "Lý Hoàng Hà",
    "className": "12A2",
    "team": 1,
    "sport": "Võ thuật",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A2-18",
    "name": "Phạm Anh Lam",
    "className": "12A2",
    "team": 2,
    "sport": "Bắn cung",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A2-19",
    "name": "Vũ Thị Nhân",
    "className": "12A2",
    "team": 3,
    "sport": "Bóng rổ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A2-20",
    "name": "Đỗ Ngọc Tâm",
    "className": "12A2",
    "team": 4,
    "sport": "Bơi lội",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 10,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "18/11/2026 11:30",
        "by": "GVCN",
        "pillar": "Học tập",
        "desc": "Hỗ trợ soạn bài ôn TN THPT cho bạn đi tập huấn",
        "delta": 5
      },
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A2-21",
    "name": "Lý Tuấn Tú",
    "className": "12A2",
    "team": 1,
    "sport": "Võ thuật",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A2-22",
    "name": "Phạm Quốc Giang",
    "className": "12A2",
    "team": 2,
    "sport": "Bắn cung",
    "attendance": "unexcused",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 1,
    "trainingDays": 0,
    "bonus": 0,
    "penalty": 22,
    "streak": 0,
    "logs": [
      {
        "time": "18/11/2026 07:20",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nghỉ học",
        "desc": "Nghỉ học không phép buổi sáng",
        "delta": -10
      },
      {
        "time": "19/11/2026 10:15",
        "by": "Tổ trưởng",
        "pillar": "Nội quy",
        "desc": "Dùng điện thoại trong giờ & quên thẻ HS",
        "delta": -12
      }
    ]
  },
  {
    "id": "12A2-23",
    "name": "Vũ Phương Kiên",
    "className": "12A2",
    "team": 3,
    "sport": "Bóng rổ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A2-24",
    "name": "Đỗ Hoàng Ngọc",
    "className": "12A2",
    "team": 4,
    "sport": "Bơi lội",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A2-25",
    "name": "Lý Anh Sơn",
    "className": "12A2",
    "team": 1,
    "sport": "Võ thuật",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 10,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "18/11/2026 11:30",
        "by": "GVCN",
        "pillar": "Học tập",
        "desc": "Hỗ trợ soạn bài ôn TN THPT cho bạn đi tập huấn",
        "delta": 5
      },
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A2-26",
    "name": "Phạm Thị Trung",
    "className": "12A2",
    "team": 2,
    "sport": "Bắn cung",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A2-27",
    "name": "Vũ Ngọc Dương",
    "className": "12A2",
    "team": 3,
    "sport": "Bóng rổ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A3-01",
    "name": "Nguyễn Văn Giang",
    "className": "12A3",
    "team": 1,
    "sport": "Cử tạ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A3-02",
    "name": "Hoàng Thanh Kiên",
    "className": "12A3",
    "team": 2,
    "sport": "Điền kinh",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A3-03",
    "name": "Võ Thùy Ngọc",
    "className": "12A3",
    "team": 3,
    "sport": "Bóng đá",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A3-04",
    "name": "Hồ Gia Sơn",
    "className": "12A3",
    "team": 4,
    "sport": "Cầu lông",
    "attendance": "training",
    "needMaterials": true,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 3,
    "bonus": 0,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "16/11/2026 07:30",
        "by": "GVCN",
        "pillar": "Nghỉ học",
        "desc": "Vắng tập huấn giải trẻ quốc gia (có QĐ - miễn trừ)",
        "delta": 0
      }
    ]
  },
  {
    "id": "12A3-05",
    "name": "Nguyễn Khánh Trung",
    "className": "12A3",
    "team": 1,
    "sport": "Cử tạ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 10,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "18/11/2026 11:30",
        "by": "GVCN",
        "pillar": "Học tập",
        "desc": "Hỗ trợ soạn bài ôn TN THPT cho bạn đi tập huấn",
        "delta": 5
      },
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A3-06",
    "name": "Hoàng Minh Dương",
    "className": "12A3",
    "team": 2,
    "sport": "Điền kinh",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A3-07",
    "name": "Võ Đức Khoa",
    "className": "12A3",
    "team": 3,
    "sport": "Bóng đá",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 2,
    "penalty": 3,
    "streak": 0,
    "logs": [
      {
        "time": "17/11/2026 07:08",
        "by": "Tổ trưởng",
        "pillar": "Nghỉ học",
        "desc": "Đi học trễ 8 phút",
        "delta": -3
      },
      {
        "time": "19/11/2026 14:20",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài",
        "delta": 2
      }
    ]
  },
  {
    "id": "12A3-08",
    "name": "Hồ Văn Nga",
    "className": "12A3",
    "team": 4,
    "sport": "Cầu lông",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A3-09",
    "name": "Nguyễn Thanh Quỳnh",
    "className": "12A3",
    "team": 1,
    "sport": "Cử tạ",
    "attendance": "excused",
    "needMaterials": false,
    "absentExcused": 1,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 0,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "17/11/2026 07:15",
        "by": "Tổ trưởng",
        "pillar": "Nghỉ học",
        "desc": "Nghỉ có phép (gia đình xin phép)",
        "delta": 0
      }
    ]
  },
  {
    "id": "12A3-10",
    "name": "Hoàng Thùy Trí",
    "className": "12A3",
    "team": 2,
    "sport": "Điền kinh",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 10,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "18/11/2026 11:30",
        "by": "GVCN",
        "pillar": "Học tập",
        "desc": "Hỗ trợ soạn bài ôn TN THPT cho bạn đi tập huấn",
        "delta": 5
      },
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A3-11",
    "name": "Võ Gia Dũng",
    "className": "12A3",
    "team": 3,
    "sport": "Bóng đá",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A3-12",
    "name": "Hồ Khánh Khang",
    "className": "12A3",
    "team": 4,
    "sport": "Cầu lông",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A3-13",
    "name": "Nguyễn Minh Nam",
    "className": "12A3",
    "team": 1,
    "sport": "Cử tạ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A3-14",
    "name": "Hoàng Đức Quân",
    "className": "12A3",
    "team": 2,
    "sport": "Điền kinh",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 2,
    "penalty": 3,
    "streak": 0,
    "logs": [
      {
        "time": "17/11/2026 07:08",
        "by": "Tổ trưởng",
        "pillar": "Nghỉ học",
        "desc": "Đi học trễ 8 phút",
        "delta": -3
      },
      {
        "time": "19/11/2026 14:20",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài",
        "delta": 2
      }
    ]
  },
  {
    "id": "12A3-15",
    "name": "Võ Văn Trang",
    "className": "12A3",
    "team": 3,
    "sport": "Bóng đá",
    "attendance": "training",
    "needMaterials": true,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 3,
    "bonus": 0,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "16/11/2026 07:30",
        "by": "GVCN",
        "pillar": "Nghỉ học",
        "desc": "Vắng tập huấn giải trẻ quốc gia (có QĐ - miễn trừ)",
        "delta": 0
      }
    ]
  },
  {
    "id": "12A3-16",
    "name": "Hồ Thanh Cường",
    "className": "12A3",
    "team": 4,
    "sport": "Cầu lông",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A3-17",
    "name": "Nguyễn Thùy Hương",
    "className": "12A3",
    "team": 1,
    "sport": "Cử tạ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A3-18",
    "name": "Hoàng Gia My",
    "className": "12A3",
    "team": 2,
    "sport": "Điền kinh",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A3-19",
    "name": "Võ Khánh Phúc",
    "className": "12A3",
    "team": 3,
    "sport": "Bóng đá",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A3-20",
    "name": "Hồ Minh Tiến",
    "className": "12A3",
    "team": 4,
    "sport": "Cầu lông",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 10,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "18/11/2026 11:30",
        "by": "GVCN",
        "pillar": "Học tập",
        "desc": "Hỗ trợ soạn bài ôn TN THPT cho bạn đi tập huấn",
        "delta": 5
      },
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A3-21",
    "name": "Nguyễn Đức Bình",
    "className": "12A3",
    "team": 1,
    "sport": "Cử tạ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A3-22",
    "name": "Hoàng Văn Huy",
    "className": "12A3",
    "team": 2,
    "sport": "Điền kinh",
    "attendance": "unexcused",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 1,
    "trainingDays": 0,
    "bonus": 0,
    "penalty": 22,
    "streak": 0,
    "logs": [
      {
        "time": "18/11/2026 07:20",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nghỉ học",
        "desc": "Nghỉ học không phép buổi sáng",
        "delta": -10
      },
      {
        "time": "19/11/2026 10:15",
        "by": "Tổ trưởng",
        "pillar": "Nội quy",
        "desc": "Dùng điện thoại trong giờ & quên thẻ HS",
        "delta": -12
      }
    ]
  },
  {
    "id": "12A3-23",
    "name": "Võ Thanh Minh",
    "className": "12A3",
    "team": 3,
    "sport": "Bóng đá",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A3-24",
    "name": "Hồ Thùy Phong",
    "className": "12A3",
    "team": 4,
    "sport": "Cầu lông",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 3,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  },
  {
    "id": "12A3-25",
    "name": "Nguyễn Gia Thư",
    "className": "12A3",
    "team": 1,
    "sport": "Cử tạ",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 10,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "18/11/2026 11:30",
        "by": "GVCN",
        "pillar": "Học tập",
        "desc": "Hỗ trợ soạn bài ôn TN THPT cho bạn đi tập huấn",
        "delta": 5
      },
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A3-26",
    "name": "Hoàng Khánh An",
    "className": "12A3",
    "team": 2,
    "sport": "Điền kinh",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 5,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "20/11/2026 16:45",
        "by": "Lớp trưởng",
        "pillar": "Nghỉ học",
        "desc": "Chuyên cần đủ 100% số tiết trong tuần",
        "delta": 5
      }
    ]
  },
  {
    "id": "12A3-27",
    "name": "Võ Minh Hiếu",
    "className": "12A3",
    "team": 3,
    "sport": "Bóng đá",
    "attendance": "present",
    "needMaterials": false,
    "absentExcused": 0,
    "absentUnexcused": 0,
    "trainingDays": 0,
    "bonus": 8,
    "penalty": 0,
    "streak": 1,
    "logs": [
      {
        "time": "19/11/2026 09:40",
        "by": "Tổ trưởng",
        "pillar": "Học tập",
        "desc": "Phát biểu xây dựng bài (+2) & Điểm kiểm tra >= 8,0 (+3)",
        "delta": 5
      },
      {
        "time": "20/11/2026 11:15",
        "by": "Lớp phó Kỷ luật",
        "pillar": "Nội quy",
        "desc": "Chấp hành tốt đồng phục, trực nhật sạch đẹp",
        "delta": 3
      }
    ]
  }
];
