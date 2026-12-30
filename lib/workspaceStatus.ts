
export const workspaceCardSelect={
    id:true,
    name:true,
    description:true,
    status:true,
    updatedAt:true,
    creator:{select:{name:true,imageUrl:true}},
    doc:{select:{updatedAt:true}},
    canvas:{select:{updatedAt:true}},
} as const;