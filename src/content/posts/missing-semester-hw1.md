---
title: Missing-Semester-hw1
author: Muelsyse
pubDatetime: 2026-12-06T15:00:00+08:00
featured: True
draft: false
tags:
    - Shell
    - Missing-Semester
series: missing-semsester
ogImage: ../../assets/images/missing-semester/hw1.jpg
description: "the missing semester home work about mit"
---

![hw1](../../assets/images/missing-semester/hw1.jpg)

保研之后的第一篇博客了！最近在实习，现在算是慢慢适应了节奏，闲下来的时候还是想学点“旧时代”的遗物。

### 知识

1. `$PATH` 这是一个环境变量，代表多个不同的路径。当在终端输入命令时，会在这些路径中找对应的程序，然后执行。 通过 `which ` 拿到命令的路径后，我们也能直接根据路径调用命令。
``` cpp
missing:~$ echo $PATH
/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
missing:~$ which echo
/bin/echo
missing:~$ /bin/echo $PATH
/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
```

2. `shell` 通过空格分隔参数，无论是几个空格最后都会当作两个参数间的间隔，可以用 `''` 引用，也可以使用 `\` 转义

``` cpp
root@job:/# echo hello     wolrd
hello wolrd
root@job:/# echo hello \    world
hello   world
root@job:/# echo hello \ \ \ \ wolrd
hello     wolrd
root@job:/# echo "hello      world"
hello      world
root@job:/# echo 'yht's linux'
> '
yhts linux

root@job-83451f87f409-20261106070248-b844d4d9b-h6h6t:/#
```
第一个打印了一个空格，是echo分隔参数的，第二个打印了三个空格，第一个是 `hello` 和 ` `的间隔，第二个是 ` ` 本身，第三个是 ` ` 和 `world` 的参数间隔。第三个五个空格，参数间隔一个和四个 ` ` 加上 `world` 组成的一个参数。

最后一个有点意思，分析一下参数， 首先 `''` 内的 `yht`解析出来和 `s` 组合，空格分割参数，`linux` 自己是一个参数，后面的 `'` 未闭合，所以输入 `enter` 其实是输入了一个换行符，闭合 `'` 后才有输出，并且有一个换行符的输出。

### 练习
2. `l` 代表 `long` ，`ls -l` 以长格式逐行展示详细信息（文件权限、链接数、所有者、所属组、大小、最后修改时间、文件名）。前10个字符代表文件的权限，按 `1 + 3 + 3 + 3` 来看，`1`代表文件类型，`-` 普通文件，`d` 目录，`l` 符号链接。 后三位为 `rwx` 代表可读、可写和可执行。数字代表为 `421`。一共三组代表 `User`，`Group`，`Others`。
3. `glob` 是通配符模型，源自早期Unix的global命令，是一种用简单特殊符号来批量匹配文件名或路径的规则。`glob` 专门匹配文件名/路径，正则表达式用来匹配文本内容。
有 `*`（匹配任意多个字符） ，`？`（匹配任意单个字符），`[...]`（匹配括号内的任意一个字符）。这里 `*.zip` 加引号是为了阻止shell提前展开，把这个模式原样交给 `find`, 让 `find` 自己去 `~/Downlaods` 以及子目录做匹配。![alt text](image.png)
这里 `{}` 是shell里的花括号展开， `ls {a,b,c}.txt` 等价于 `ls a.txt b.txt c.txt`。
4.
| 能力 | `'单引号'` | `"双引号"` | `$'ANSI-C 引号'` |
| --- | :---: | :---: | :---: |
| 保留空格、阻止 `*` 展开 | ✅ | ✅ | ✅ |
| 展开 `$变量` 和 `$(命令)` | ❌ | ✅ | ❌ |
| 解析 `\n` `\t` `\'` 等转义符 | ❌ | ❌ (仅转义 `\"` `\$` `\\` `` \` ``) | ✅ |

``` cpp
root@job:/data/test# echo 'hi $USER\n'
hi $USER\n
root@job:/data/test# echo "hi $USER\n"
hi root\n
root@job# echo $'hi $USER\njon\'s\tworld'
hi $USER
jon's   world
root@job:/data/test#
```
单引号不管特殊字符，照常输出。双引号解析变量，ANSI-引号正常解析如 `\n` 等特殊字符。按 ANSI C 语言的字符串转义规则来解析里面的内容。

5. `ls /nonexistent /tmp 1>1.txt 2>2.txt`  `ls /nonexistent /tmp >a.txt 2>&1`  
   ![alt text](image-1.png)
   ![alt text](image-2.png)
看上图，不同顺序的命令都是 错误信息在前面，1 和 2 共享同一个写入位置，谁先真正落盘，谁就排在前面，不会覆盖。stderr（2 号）无缓冲：报错一产生，立刻写入。
stdout（1 号）全缓冲：正常输出会先攒在内存缓冲区里（通常 4KB），等攒满或者程序结束前才一次性刷进。
    ![alt text](image-3.png)
这种方式 两者打开两个句柄，都从文件开头写，stdout 覆盖率 stderr 的输出。

6. `exit status` 来自 `waitpid` 的返回值。 0~255，127 表示没有找到命令， 126表示找到但是不可执行。
`[ -d /tmp/mydir ] || mkdir /tmp/mydir`， `test` 命令，`-d` 表示文件夹 `-f` 表示普通文件，`-e` 存在就行。 `[ -d /tmp/mydir ] || mkdir /tmp/mydir`

7. 子进程无法改变父进程的状态， 如果cd 是独立程序， shell 执行时先创建一个子进程，然后在这个子进程中执行cd 切换cmd， 等子进程结束，退出销毁，父进程（shell）的cmd 从未改变。所以应该作为内建命令 由shell进程亲自调用 chdir()。所以只要需要改变shell进程状态的命令都是内建命令。

8. 如果直接运行会有权限问题， `chmod +x ./check.sh` 是给这个脚本加上三组可以执行的权限。
   ![alt text](image-5.png)

10. set 用来开关shell运行的某些选项，-x 全称是 xtrace（执行追踪 / 调试模式）：
Shell 在执行每一条命令之前，都会先把**变量展开**后的实际命令打印到标准错误（stderr），并且行首默认带上 + 前缀。
![alt text](image-6.png)

11. 命令替换（Command Substitution） 先执行括号里的命令，再把它的标准输出（stdout）直接“贴”回原来的位置（类似编程语言里的函数返回值）。 推荐写法 `$()` 参考示例：`cp notes.txt notes_$(date +%Y-%m-%d).txt`
``` cpp
# 1. 把命令结果存进变量
file_count=$(ls -1 | wc -l)
echo "当前目录共有 $file_count 个条目"

# 2. 动态生成带日期的文件名
touch "note_$(date +%Y%m%d).txt"

# 3. 作为另一个命令的参数
cd "$(dirname "$(which bat)")"   # 跳到 bat 可执行文件所在的目录
```

12. 用 `#@` 替换
    ![用一个20%概率失败的例子演示](image-7.png)

| 参数 | 含义 | 场景 |
| --- | --- | --- |
| `$0` | 当前脚本文件名（或 Shell 名称） | `echo "Usage: $0 ..."` |
| `$#` | 传入的参数总个数 | `if [ $# -eq 0 ]` |
| `"$@"` | 所有参数，保持各自独立（`"$1"` `"$2"` ...） | `while "$@" > ...`（转发命令/遍历参数必用） |
| `"$*"` | 所有参数拼成一整个字符串（默认空格连接） | `echo "Running: $*"`（打印日志用） |
| `$?` | 上一条命令的退出状态码（`0` 成功，非 `0` 失败） | `echo $?` |
| `$!` | 最近一个后台命令（`&`）的进程号 PID | `stress --cpu 8 &` 后面的 `STRESS_PID=$!` |
| `$$` | 当前 Shell 进程自身的 PID | 常用来拼不重名的临时文件，如 `/tmp/run_$$.log` |
| `$-` | 当前 Shell 已开启的所有 `set` 选项字母 | 运行 `echo $-`，能看到当前有没有开 `e`、`u`、`x` 等标志 |
| `$_` | 上一条命令的最后一个参数 | 终端里刚敲完 `mkdir /data/long/dir`，紧接着敲 `cd $_` 就能秒进刚建的目录！ |

13. 先一步一步写，再合并。
``` cpp
root@job:/data/test# find ~ -type f | grep -oE '[^/]+\.[^/]+$' | grep -oE '[^/.]+$' |sort | uniq -c | sort -nr | head -5
   9948 js
   4368 md
   2834 json
   1881 cjs
   1858 cts
root@job:/data/test#
```
熟悉正则表达式。 先找到 `-o` 只输出匹配的那一段。
`... | sort | uniq -c | sort -nr | head -n 5` 这个常用来排序找数量，Top-N 频次统计范式。查日志里报错最多的接口、访问最多的 IP、最常用的命令。

>[!NOTE]
>shell 命令在解析参数时， 会把引号去除后再给命令程序，所以 `grep -oE \.[^/]+$` 就把 `\` 去掉之后才执行，导致出错，所以要加上 `'` 。
``` text
你输入的原始文本
   │
   ▼ 1. 切分词块（Tokenization）
   │    按没被保护的空格、|、;、> 等，把整行切成【命令】和【一个个参数】
   │
   ▼ 2. 各种展开（Expansions，按严格先后顺序）
   │    ① 花括号展开      {a,b}.txt  →  a.txt b.txt
   │    ② 波浪号展开      ~          →  /root
   │    ③ 变量/命令替换   $USER, $(pwd)
   │    ④ 词拆分          没加双引号的变量结果，再按空格切碎
   │    ⑤ 通配符展开      *.txt, [abc] 替换成当前目录匹配的文件名
   │
   ▼ 3. 引号去除（Quote Removal）
   │    把所有【你手敲的、用来指挥 Shell 的】'  "  \ 全部剥掉！
   │
   ▼ 4. 交给目标程序执行
        此时 grep / find / echo 才启动，它们只能看到第 3 步“剥完皮”后的最终参数列表

```

14. `xargs` 会把 把管道左边流过来的每一项文本，组装成右边命令的参数。如果不用 `xargs`，`find . -type f -name "*.sh" | wc -l` 会统计有多少脚本，而不是脚本有多少行。`find . -type f -name "*.sh" -print0 | xargs -0 wc -l` 用 `-print0` 把输出的分隔符变成`\0` ，然后让 `xargs` 用 `-0` 分割就不会分割带空格的文件名了。

15.
``` cpp
root@job:/data/test# curl -s https://missing.csail.mit.edu/ | grep -oE "<strong>1/[0-9]+/26</strong>" | wc -l
9
root@job:/data/test#
```

16. `curl -s https://microsoftedge.github.io/Demos/json-dummy-data/64KB.json | jq '.[] | select(.version > 6) | .name'` jq的内部管道在一对单引号内。
`curl -s https://microsoftedge.github.io/Demos/json-dummy-data/64KB.json | jq -r '.[] | select(.version > 6) | "\(.name) (\(.version))"'` 字符串插值用 `\()`，`-r` 去掉双引号。

17. `awk '条件 { 动作 }' 文件`，`-F` 指定分隔符。`;` 用于分隔不同语句，`,` 用于间隔 `print` 的多个打印项。
``` cpp
root@job:~# printf 'a 50 x\nb 150 y\nc 200 z\n' | awk '$2 > 100 {t = $1; $1 = $3; $3 = t; print}'
y 150 b
z 200 c
```

18.
``` shell
missing:~$ ssh myserver 'journalctl -u sshd -b-1 | grep "Disconnected from"' \
  | sed -E 's/.*Disconnected from .* user (.*) [^ ]+ port.*/\1/' \
  | sort | uniq -c \
  | sort -nk1,1 | tail -n10 \
  | awk '{print $2}' | paste -sd,
postgres,mysql,oracle,dell,ubuntu,inspur,test,admin,user,root
```
`journalctl` 用于Linux 上查看 systemd 系统日志的工具，`-u -sshd` 只过滤 负责处理外部 SSH 登录请求的后台服务的日志， `-b -1` 只管理上次开机。`-0` 只管理这次。
`grep` 获取连接失败的， `\` 表示续行符。
`sed`：流编辑器（Stream Editor），逐行处理文本。`-E`：开启扩展正则（这样括号 (...) 和 + 不用加反斜杠）。 `'s/查找模式/替换内容/'`：s = substitute（替换），三个 / 是分隔符。`\1` 用于替换第一个括号的内容。
`Jan 10 03:12:45 myserver sshd[1234]: Disconnected from authenticating user root 185.12.34.56 port 54321 [preauth]` 一条示例。
`-k起始列,结束列` 表示按指定列排序
`-s` 把多行拼成一行，`-d` 把指定分隔符。
``` shell
root@job:~# cat ~/.bash_history | sort | uniq -c | sort -nr | head -10
     22 ls
     22
     10 codex
      4 codex logout
      4 clear
      3 codex --version
      3 cd data
      3 cd ../
      2 which ls
      2 vim debug.sh
```
可以用 `NF` 过滤空行。
``` shell
root@job:~# awk 'NF > 0 {print $1}' ~/.bash_history | sort | uniq -c | sort -nr | head -10
     41 ls
     24 find
     22 echo
     22 cd
     19 codex
     12 curl
      9 if
      9 git
      8 vim
      8 cat
root@jobt:~#
```