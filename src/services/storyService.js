import axios from "axios";
import { storyService } from "../environment/Environment";

export const storyList = async (token, categoryId, examId) => {
  return await axios.get(`${storyService}/v1/stories`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    params: {
      size: 10,
      page: 0,
      active: true,
      status: "ACTIVE",
      dateCriteria: "YES",
      categoryId,
      examId,
    },
  });
};

// use this method for modifying story data
const modifyStoryData = (data) => {
  const types = Array.from(new Set(data.map((val) => val.type)));
  const modData = types.map((val, idx) => {
    const avImage = avatars.filter((av) => av.type === val)[0];
    const stories = data
      .filter((story) => story.type === val)
      .map((story) => {
        return {
          story_id: story.storyId,
          story_image: story.imageUrl,
          swipeText: "",
        };
      });
    return {
      user_id: idx + 1,
      user_image: avImage?.image ? avImage.image : story1,
      user_name: val,
      stories,
    };
  });
  return modData;
};
