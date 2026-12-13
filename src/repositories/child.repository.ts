import { prisma } from "../config/database";
import { CreateChildInput } from "../validators/child.validator";

export const findChildByIdForParent = async (
    childId: number,
    parentId: number
) => {
    return prisma.child.findFirst({
        where: {
            id: childId,
            parentId,
        },
    });
};

export const createChild = async (
    data: CreateChildInput,
    parentId: number
) => {
    return prisma.child.create({
        data:{
            ...data,
            parentId,
        },
    });
};

export const findChildrenByParentId = async (
    parentId: number
) => {
    return prisma.child.findMany({
        where: {
            parentId,
        },
        orderBy: {
            createdAt: "desc",
        },
    })
}