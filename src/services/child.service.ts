import * as childRepository from "../repositories/child.repository";
import { CreateChildInput } from "../validators/child.validator";

export const createChild = async (
    data: CreateChildInput,
    parentId: number
) => {
    return childRepository.createChild(data, parentId);
};

export const getMyChildren = async (parentId: number) => {
    return childRepository.findChildrenByParentId(parentId);
};