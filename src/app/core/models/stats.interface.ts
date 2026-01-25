export interface AdminStats {
  counts: {
    users: number;
    blogs: number;
    projects: number;
    testimonials: number;
    comments: number;
    system_errors: number;
  };
  changePct: {
    users: number;
    blogs: number;
    projects: number;
    testimonials: number;
    comments: number;
  };
  windowDays: number;
}

export interface UserStats {
  userId: string;
  comments: number;
  reactions: number;
}

