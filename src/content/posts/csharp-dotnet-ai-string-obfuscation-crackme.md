---
title: "C# .NET AI字符串混淆CrackMe 复盘：动态调试与静态绕过"
description: "从 DIE 识别、dnSpyCE 打开单文件，到动态调试拿到 flag、改返回值绕过，再到静态删除 if 校验，完整记录这个 C# .NET AI 字符串混淆 CrackMe 的解题过程。"
pubDatetime: 2026-12-19T00:00:00+08:00
modDatetime: 2026-12-19T00:00:00+08:00
tags:
  - 逆向
  - C#
  - .NET
  - CrackMe
  - dnSpyCE
featured: false
draft: false
---

## 如何获取

[C# .net AI字符串混淆CrackMe - 吾爱破解 - 52pojie.cn](https://www.52pojie.cn/thread-2108567-1-2.html)

下载下来的文件是 `cm.exe`。

![下载下来的 cm.exe](https://testr2china.neoorigin.cn/img/1797622260790_j6e2es48.png)

按照国际惯例，把 `cm.exe` 解压出来，先用 DIE 扫一下。

![DIE 扫描 cm.exe](https://testr2china.neoorigin.cn/img/1797622360247_868dl2mn.png)

我们发现这个文件是 CSharp，且进行了bad namings，并且还有 PDB。

由于是单文件，我也懒得使用解包软件把 dll 解包出来，索性直接使用 [dnSpyCE](https://github.com/dnSpyCE/dnSpyCE/releases) 最新版的加持，可以直接打开单文件，自带框架/不带框架通杀。

![dnSpyCE 打开单文件](https://testr2china.neoorigin.cn/img/1797622635200_zowde2hj.png)

进入后发现，此类非常蒙古，这应该就是 bad namings。

![badname 混淆类](https://testr2china.neoorigin.cn/img/1797623261714_pnz2fodr.png)

随后在此类的下方有看到字符串。此时，笔者意识到这里的字符串肯定有一处会去解密它，笔者先撂一边，去找输入 flag 的地方。

![输入 flag 的位置](https://testr2china.neoorigin.cn/img/1797623410249_y7l46n7i.png)

随后笔者就看到了输入 flag 的逻辑，当按钮被按下时会获取：

```csharp
Ol1O11IlIO1000ll1ll00.O1IOOO1O111l00lO000Il(new Func<string>(Ol1O11IlIO1000ll1ll00.IlO0O010I11l11O0OOIO1))
```

和

```csharp
Ol1O11IlIO1000ll1ll00.O1IOOO1O111l00lO000Il(new Func<string>(Ol1O11IlIO1000ll1ll00.IOOOOOl0OIl0100l0001))
```

并且会把它们两个进行杂交运动，也就是加起来，和用户输入的进行判断。

现在逻辑搞清楚了，既然无法静态分析，那就动态调试。

![动态调试入口](https://testr2china.neoorigin.cn/img/1797623650121_4ejt1uym.png)

好家伙，所有运算都在这个地方，导致可以非常轻而易举地下断点，把 Flag 找出来。

3 次循环得到前几位，紧接着又是 3 次得到最后几位。

![循环得到前半段](https://testr2china.neoorigin.cn/img/1797623819525_mmrfulju.png)

![循环得到后半段](https://testr2china.neoorigin.cn/img/1797623830075_zfhrahtj.png)

那密码就是：

```text
MTAw + ODYr = MTAwODYr
```

![第一次输入结果](https://testr2china.neoorigin.cn/img/1797624241389_dz7z7jba.png)

实际上是不正确的，因为还进行了一次 Base64 运算，实际上的答案为：

![Base64 运算结果](https://testr2china.neoorigin.cn/img/1797624181259_caj94bk5.png)

```text
10086+
```

![正确输入](https://testr2china.neoorigin.cn/img/1797624296484_uhjj8k3f.png)

这次正确了。

## 更简单的方法

其实还有一种更简单的方式。

![动态调试改返回值](https://testr2china.neoorigin.cn/img/1797624572875_3c36hfig.png)

动态调试时直接更改返回值，使 `if` 始终返回为 `true`。

在 `if (flag)` 打个断点，程序随便输入，然后按下按钮，出现了 `False`。

![断点出现 False](https://testr2china.neoorigin.cn/img/1797624681685_afpbuyh5.png)

点击字段修改为 `true`，然后继续。

![把 False 改成 true](https://testr2china.neoorigin.cn/img/1797624688014_caucpv8d.png)

成功。

## 静态暴力绕过

现在我们假设红圈是程序正常业务逻辑，绿圈是校验失败退出逻辑。

![正常逻辑与失败逻辑](https://testr2china.neoorigin.cn/img/1797624822517_bqyjcg0e.png)

我们可以直接把 `if` 给删除掉，使用 dnSpyCE 的编辑方法。

从：

![修改前](https://testr2china.neoorigin.cn/img/1797624979800_y3cwgvdh.png)

变成：

![修改后](https://testr2china.neoorigin.cn/img/1797625019212_8qx2joae.png)

现在程序的逻辑是按钮被点击直接跳转至业务代码，根本没有一个判断。

![静态绕过后的效果](https://testr2china.neoorigin.cn/img/1797625093521_kb65xtxq.png)
