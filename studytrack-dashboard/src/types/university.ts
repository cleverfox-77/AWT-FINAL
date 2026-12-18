export type University = {
    id: string,
    name: string,
    country: string,
    city: string | null,
    website: string | null,
    description: string | null,
    isActive: boolean,
    createdAt: string,
    updatedAt: string,
}

export type Program = {
    id: string,
    name: string,
    degreeLevel: string,
    fieldOfStudy: string | null,
    languageOfInstruction: string | null,
    durationMonths: number | null,
    officialUrl: string | null,
    description: string | null,
    isActive: boolean,
    createdAt: string,
    updatedAt: string,
}
