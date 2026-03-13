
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

export interface Event {
    id: string;
    title: string;
    description: string;
    date: string;
    location: string;
    registration_url: string;
    image_url: string;
    status: string;
    category: string;
}
