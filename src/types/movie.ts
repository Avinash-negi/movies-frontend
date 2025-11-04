export interface Movie {
  id?: string;
  title: string;
  publishingYear: number;
  poster?: string;
  posterFile?: File;
}

export interface MovieFormData {
  title: string;
  publishingYear: number;
  poster?: File;
}

