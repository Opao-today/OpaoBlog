/**
 * 运营团队成员信息
 * 新增/修改成员只需编辑下面的数组，每个成员包含：
 * name      名字
 * intro     介绍（字符串数组，每项单独一行）
 * languages 常用编程语言
 * location  居住地
 * email     邮箱
 * avatar    头像图片路径（图片放在 public/ 目录下，使用站内路径避免外链被墙）
 */
export interface TeamMember {
  name: string;
  intro: string[];
  languages: string[];
  location: string;
  email: string;
  avatar: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Raven / 骁亦",
    intro: [
      "骁亦他是一个热爱编程的人。",
      "他的主要兴趣爱好是 CSharp 混淆 / 反混淆 / 逆向（CrackMe），他非常喜欢福瑞文化，他是个 Gay，他喜欢嘴臭并且破解一些狗屎。",
      "他欢迎Furry来扩列，发送你的QQ号到下方邮箱，仅限Furry。",
    ],
    languages: ["CSharp", "Vue"],
    location: "中国重庆",
    email: "Anym0r2@iCloud.com",
    avatar: "/avatar.png",
  },
];
