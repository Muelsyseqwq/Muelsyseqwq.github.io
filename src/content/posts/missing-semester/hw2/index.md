---
title: Command-line environment
author: Muelsyse
pubDatetime: 2026-12-07T21:42:34+08:00
featured: true
draft: false
tags:
  - Missing Semester
  - 古法
series: Missing Semester
ogImage: ./cover.png
description: ""
---

![我的女友小葱](./cover.png)

## 知识

### Parameter

1. `shell` 程序在执行时会接受一个参数列表。`$0` 代表命令本身。参数本质上是字符串，解析靠对应程序。比如 `ls -l floder/`，就在运行 `usr/bin/ls` 这个程序，并传入一组参数。 `$@` 以列表形式访问所有参数，`$#` 获取参数个数。
2. 特殊参数有 `-`，`--` 表示选项（flags），顺序不重要。这是程序做到的不是 `shell` 具备的。单独的 `--` 表示之后都是普通的位置参数。
3. 程序运行前，`shell` 会把通配符，`glob`等替换成真正的参数再执行。
### Stream
1. pipe连接的程序是**同时**启动的，而非一个接着一个。
2. 命令末尾带 `&` 让其在后台运行。
3. `-` 可以作为文件名表示从标准输入中读取。
4. 每个程序有 `stdin(0) stdout(1) stderr(2)` 三种stream。
   - `shell` 把什么接到 `stdin`，什么就是标准输入，程序本身不关系另一头连着什么。默认键盘输入就是标准输入。文件重定向进入也是标注输入，比如 `wc -l < ~/.bash_history`。`wc` 只从0号口读取数据，并不知道文件是那个。但是非重定向的方式不是标准输入，`wc` 程序将其当作参数自己执行。如下，前者知道文件名，后者不知道。键盘输入，管道，重定向 `<` `Here-string` 都是标准输入。
   -  `&>` 将两种输出同时重定向到一个文件。`>>` 追加。
``` shell
root@ai:~$ wc -l ~/.bash_history
392 /root/.bash_history
root@ai:~$ wc -l < ~/.bash_history
392
root@ai:~$
```
上面的是 `Here-String`, 后面的是 `Here-doc`。直到遇到 `EOF` 才结束。中间所有行都当作标准输入。
``` shell
grep "hi" <<< "hello hi"
# 效果等价于：echo "hello hi" | grep "hi"

wc -w <<< "one two three"
# 输出：3（统计单词数）

cat <<'EOF' > config.txt
host=127.0.0.1
port=8080
user=$USER
EOF
```
5. `2> /dev/null` 丢掉错误输出。

### 环境变量
1. 访问变量使用 `$`, `foo=bar` 而 `foo = bar` 会被当作调用命令和传入两个参数从而出错。
2. 将程序的输出捕获到变量里，`file=$(ls)` 。
``` shell
root@ai:/data/test$ file=$(ls)
root@ai:/data/test$ echo $file
1.txt 2.txt 64KB.json a.txt b.txt c.txt check.sh check1.sh check2.sh debug.sh file1.txt file2.txt file3.txt flaky.sh notes.txt notes_2026-12-06.txt test_runs_1796554363.log
```
3. 局部变量子进程无法继承，而 `export` 后可以。![alt text](image-1.png)  这里上方子进程没有 `DEBUG` 这个变量，下方是**单次临时环境变量**，会临时把变量放进紧跟着这一子进程的环境变量里，而当命令结束，临时变量就失效。`shell` 在执行命令时会检查环境变量。
4. `export` 的作用是给变量 DEBUG 打上一个持久的“导出（exported）”属性标记，你在当前 `shell` 进程更改他，就是持久性更改，在本次session有效，如果想要每次启动就生效需要写入 `~/.bashrc` 。这解释了为什么当时我用`api`需要每次连机器的时候都 `export` 一下。
``` shell
root@ai:/data/test$ DEBUG=1
root@ai:/data/test$ echo $DEBUG
1
root@ai:/data/test$ bash -c 'echo $DEBUG'

root@ai:/data/test$ export DEBUG=1
root@ai:/data/test$ bash -c 'echo $DEBUG'
1
root@ai:/data/test$ DEBUG=2
root@ai:/data/test$ bash -c 'echo $DEBUG'
2
```

### 返回值
1. `$?` 返回上一个程序的 `return code` 。
2. `&&` 和 `||` 是短路运算符，`&&` 第一个程序成功了才会执行，`||` 第一个程序失败才会执行。
``` shell
# echo 仅当 grep 成功时才会运行（找到匹配项）
grep -q "pattern" file.txt && echo "Pattern found"

# echo 仅在 grep 失败（不匹配）时运行
grep -q "pattern" file.txt || echo "Pattern not found"

# true 是一个总是成功的 shell 程序
true && echo "This will always print"

# false 是一个总是失败的 shell 程序
false || echo "This will always print"
```

### signal
1. signals 是一种软件中断，是 shell 向程序发送一个带有特定代码的信号，程序收到后如果可以处理，执行对应的代码，否则直接退出。可以编写程序处理不同的 signal 。
2. `Ctrl-C` 会发送一个 `SIGINT` 的信号，`Ctrl-\` 发送 `SIGNQUIT` 。`Ctrl-Z` 发送 `SIGTSTP` 暂停进程。 可以通过 `kill` 命令显式的给进程发送 signal，比如 `kill -SIGCONT PID` 。
3. 下方是一个例子，`Ctrl-Z` 暂停进程后，`kill` 发送信号重启，此时无法使用 `Ctrl-Z` 暂停，原因是第一次暂停后，`Bash` 重新接管终端，重启后 `sleep` 在后台执行，而 `Ctrl-Z` 是向终端的前台进程组的所有进程发送`SIGTSTP` 信号。但是可以用 `kill` 暂停，而进程在暂停时会收到信号，`SIGCONT` 启动，`SIGINT` 内核先将其标记为待处理，等进程恢复后，`SIGINT` 的默认动作将其退出。 `SIGKILL` 内核直接终止进程。
4. 命令末尾加上 `&` 会让其在后台执行，但是 `stdout` 还是当前shell的，`fg/bg` 会重启暂停的程序。但后台进程也是当前终端的子进程，终端关掉后也会一起死掉（收到一个 `SIGHUP` 的信号）。
``` shell
root@ai:/data/test$ sleep 1000
^Z
[1]+  Stopped                 sleep 1000
root@ai:/data/test$ jobs -l
[1]+ 29017 Stopped                 sleep 1000
root@ai:/data/test$ kill -SIGCONT 29017
root@ai:/data/test$ jobs -l
[1]+ 29017 Running                 sleep 1000 &
root@ai:/data/test$ kill -SIGSTP 29017
-bash: kill: SIGSTP: invalid signal specification
root@ai:/data/test$ kill -SIGTSTP 29017

[1]+  Stopped                 sleep 1000
root@ai:/data/test$ kill -SIGINT 29017
root@ai:/data/test$ jobs -l
[1]+ 29017 Stopped                 sleep 1000
root@ai:/data/test$ kill -SIGCONT 29017
root@ai:/data/test$ jobs -l
[1]+ 29017 Interrupt               sleep 1000
root@ai:/data/test$
```

### remote
1. `ssh -p port user@ip` ssh连接流程如下
2. 本地有`~/.ssh/id_ed25519` 放置自己的私钥和公钥 `.pub` ，`~/.ssh/known_hosts` 保存信任服务器的公钥。服务器端放自己的私钥和一个公钥 `.pub` ，用来向本地证明身份，保存获准登录的用户公钥。私钥用来生成签名，对方用公钥原始数据和签名来验签，通过就说明这份数据是对应的私钥签的。每次连接都是先对照公钥，再验证私钥。
```mermaid
sequenceDiagram
    participant W as Windows 本机
    participant S as ai-dev 服务器
    W->>S: 根据 SSH 配置连接 10.127.48.252 的 31394 端口
    S-->>W: 提供主机公钥和握手签名
    Note over W: 对照 known_hosts，验证服务器身份
    Note over W,S: 握手完成，建立加密连接
    W->>S: 申请以 root 登录，提交登录公钥和本次会话的签名
    Note over S: 查 /authorized_keys，并验证签名
    S-->>W: 公钥认证成功，打开远程终端
```
3. `scp file user@ip:/dist/` 文件传输

### tmux
1. SSH 断开后，连接到 SSH 终端的 tmux 客户端会退出。远端的 tmux 服务端继续维持各个窗格的终端，因此窗格里运行的进程可以继续运行。

### 定制shell
1. 很多命令行程序通过纯文本配置文件（dotfiles，以.开头如 `~/.bashrc`）来配置。
2. shell 在执行命令时，默认在 `$PATH` 找, 所以我们运行脚本时需要 `./` 告诉他去这里找。 我们可以通过修改环境变量 `PATH` 让 shell 能够找到。
``` shell
root@ai:/data/test$ echo $PATH
/root/.local/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
root@ai:/data/test$ pwd
/data/test
root@ai:/data/test$ export PATH = "$PATH:/data/test"
-bash: export: `=': not a valid identifier
-bash: export: `/root/.local/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/data/test': not a valid identifier
root@ai:/data/test$ export PATH="$PATH:/data/test"
root@ai:/data/test$ touch script.sh
root@ai:/data/test$ script.sh
-bash: /data/test/script.sh: Permission denied
root@ai:/data/test$ chmod +x script.sh
root@ai:/data/test$ script.sh
```
3. 但是持久化这个配置需要写入 `~/.bashrc`，当创建一个 shell 进程，会先读取这个文件并执行。

## 练习

### 参数与Globs

1. 可以创建以 `-` 开头的文件或目录。删除不能直接 `rm *myfile` ，因为 shell 会把 `*` 替换成 `-` 再传给 `rm` ，所以可以 `rm ./*myfile`
2. `ls -alh --color --sort=time`
3. 进程替换 `<(command)` 可以把一个命令的输出当成文件来用。`printenv` 输出的是纯键值对，`export` 输出的是可直接被 bash 重新执行的声明语句，每一行都有一个前缀 `declare -x`。

- 要理解为什么两者的输出有两行不同，需要先了解 bash 运行命令的方式： 对于外部命令，像 `printenv` `ls` `cat` 这些， Bash 必须先创建一个子进程，如果直接运行， Bash 自己就结束了。
- Bash 本身只是一个正在运行的程序（进程），通常是一个死循坏等待用户输入。内置命令代码直接写在 Bash 内部，执行时只需要调用内部函数，不需要新进程，而外部命令是硬盘上的另一个独立的可执行文件，如 `/usr/bin/printenv`，当使用 `execve()` 系统调用来加载并运行另一个程序时，会**直接用新程序覆盖当前进程的内存和代码**。如果 Bash 直接执行，当新程序结束，终端就结束了。所以需要生成一个子进程，在其中执行（`fork + exec`）。
- 在这一步 Bash 会把传递给子进程的环境变量里的 `_` 改成对应的程序, 比如 `/usr/bin/printenv`。`printenv` 把操作系统给他的环境变量都打印出来，所以有`_=/usr/bin/printenv` 这一行。而 Bash 源码把 `_` 过滤掉了，因为 `_` 是动态变化的， 导出来再重新赋值没有意义。
- 其次是 `SHLVL=0/SHLVL=1`，`SHLVL` 这个变量记录了当前 Bash 嵌套了多少层。这个区别与 Linux 的进程优化有关系。
- 进程优化，创建临时子shell时，如果子shell发现跑完某个程序（比如 `ls`）就没事了，直接跳过 `fork`，原地 `exec`，这样会少用一个进程。`(),$(),|` 都会先创建一个子shell，而 Bash 规定，只要执行 `exec` （包括隐式），就在替换前统一把环境变量的 `SHLVL` 减1，而 `printenv` 不是 Bash,不会把 `SHLVL` 加回去，所以打印 `0`。

### 环境变量
1. 当写入文件 `marco.sh`， 如果直接执行 `./marco.sh` 会创建一个子 shell 执行，并且需要在 `.sh` 文件显式调用定义的函数，执行完就销毁。所以需要 `source marco.sh` 将其加入 shell 里，就能直接运行了。
``` shell
root@job:/data/test# source marco.sh
root@job:/data/test# marco
已保存目录：/data/test
root@job:/data/test# cd ../
root@job:/data# cd ../
root@job:/# polo
root@job:/data/test# vim marco.sh
root@job:/data/test# cat marco.sh
#!/usr/bin/bash

marco(){

        MARCO_DIR=$(pwd)
        echo "已保存目录：$MARCO_DIR"
}


polo(){
        if [ -z "$MARCO_DIR" ]; then
                echo "请先执行 marco 保存目录"
                return 1
        fi
        cd "$MARCO_DIR" || return 1
}

root@job:/data/test#
```
### 返回码
``` shell
root@my-dev:~# ./test.sh
第7次出现失败。
===标准输出===
Something went wrong
Everything went according to plan
Everything went according to plan
Everything went according to plan
Everything went according to plan
Everything went according to plan
Everything went according to plan
Something went wrong
===标准错误===
The error was using magic numbers
root@my-dev:~# cat ./test.sh
#!/usr/bin/bash


i=1
while ./script.sh 1>>out.log 2>err.log;do
        i=$((i + 1))
done

echo "第$i次出现失败。"

echo "===标准输出==="
cat out.log

echo "===标准错误==="
cat err.log

root@my-dev:~#
```

### 信号与任务控制
1.
``` shell
root@my-dev:~# sleep 1005
^Z
[1]+  Stopped                 sleep 1005
root@my-dev:~#
root@my-dev:~# bg
[1]+ sleep 1005 &
root@my-dev:~# pgrep -a sleep
44321 sleep 1005
44327 sleep 10
44330 sleep 10
root@my-dev:~# pkill -f "sleep 1005"
root@my-dev:~# pgrep -a sleep
44687 sleep 10
44769 sleep 10
[1]+  Terminated              sleep 1005
```
2.
``` shell
root@my-dev:~# sleep 60 &
[1] 46208
root@my-dev:~# wait 46208
ls
[1]+  Done                    sleep 60
root@my-dev:~# ls
0  err.log  out.log  script.sh  test.sh
root@my-dev:~#
```
`wait` 只对当前 shell 的子进程有效。
``` shell
root@my-dev:~# sleep 1000 &
[1] 48142
root@my-dev:~# logout
root@my-dev:~# wait 48142
-bash: wait: pid 48142 is not a child of this shell
root@my-dev:~#
```
不要在脚本里用 `wait` 那效果还是一样的，用提示的 `kill -0` 就行。而如果不是 `source` 直接调用脚本也是在一个子 shell 里做这件事，所以并不会等待 `sleep`。
``` shell
root@my-dev:~# source pidwait.sh
root@my-dev:~# sleep 60 &
[1] 54119
root@my-dev:~# pidwait 54119
ls
[1]+  Done                    sleep 60
root@my-dev:~# ls
0  err.log  out.log  pidwait.sh  script.sh  test.sh
root@my-dev:~# vim pidwait.sh
root@my-dev:~# cat pidwait.sh
#!/usr/bin/bash
pidwait(){

  if [ $# -eq 0 ]; then
    echo "pidwait pid"
    return 1
  fi

  while kill -0 "$1" 2>/dev/null;do
        sleep 1
  done
}
root@my-dev:~#

root@my-dev:~# sleep 60 &
[1] 55798
root@my-dev:~# ./pidwait.sh 55798
root@my-dev:~# ls
0  err.log  out.log  pidwait.sh  script.sh  test.sh
root@my-dev:~# pidwait 55798
ls
[1]+  Done                    sleep 60
root@my-dev:~# ls
0  err.log  out.log  pidwait.sh  script.sh  test.sh
root@my-dev:~#
```

### 文件与权限
1. `find ./test -type f -printf "%T@ %p\n" | sort -nr | head -n10`



## References
[missing-semester-2](https://missing-semester-cn.github.io/2026/command-line-environment/)