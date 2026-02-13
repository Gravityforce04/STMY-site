
export interface Member {
    id: string;
    name: string;
    role: string;
    company: string;
    avatar_url: string;
    twitter_handle: string;
    skills: string[];
    achievements?: any;
    is_featured: boolean;
}

export interface Partner {
    id: string;
    name: string;
    logo_url: string;
    website_url: string;
    category: string;
}
