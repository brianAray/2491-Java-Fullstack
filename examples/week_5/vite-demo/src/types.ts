export interface StudentResponse {
    id: number;
    name: string;
    departmentName: string;
    bio: string | null;
    enrolledCourseTitles: string[];
}