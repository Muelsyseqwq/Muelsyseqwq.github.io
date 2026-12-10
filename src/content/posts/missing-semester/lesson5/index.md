---
title: Version Control and Git
author: Muelsyse
pubDatetime: 2026-12-09T04:00:51+08:00
featured: true
draft: false
tags:
  - version-control
series: Missing Semester
ogImage: ./cover.png
description: ""
---

![cover](./cover.png)

## Git

### 数据模型
Git中，文件称为`blob`，目录称为 `tree`。快照就是某一个时刻，所有被记录的文件和目录的完整状态。逻辑上，每个快照都是完整的项目状态；存储时，Git 会复用没有变化的内容，不会每次都重复复制所有文件。文件内容保存在 blob 中，快照通过 tree 引用这些 blob。文件没有变化时，新旧快照可以引用同一个 blob，无需重复存储。新内容需要更新 blob 和相关的 tree 。顶层 tree 是 Git 表示一个快照的入口。 从这棵 tree 出发，沿着引用找到所有子 tree 和 blob，就能还原整个项目当时的状态。
``` text
<root> (tree)
|
+- foo (tree)
|  |
|  + bar.txt (blob, contents = "hello world")
|
+- baz.txt (blob, contents = "git is wonderful")
```

### 关联历史
通过有向无环图 (DAG) 关联历史，不用线性类似历史版本是因为这种方式可以展示出拓扑结构，比如两个并列分支来自同一个历史快照，最后可能对这两个合并提交。Git可以记录，但无法在历史版本上直接做修改。
``` text
o <-- o <-- o <-- o <---- o
            ^            /
             \          v
              --- o <-- o
```

### 数据模型
``` text
// a file is a bunch of bytes
type blob = array<byte>

// a directory contains named files and directories
type tree = map<string, tree | blob>

// a commit has parents, metadata, and the top-level tree
type commit = struct {
    parents: array<commit>
    author: string
    message: string
    snapshot: tree
}
```

### 对象和内容寻址
上面提到的三种数据结构都称之为 `object`，在存储中，所有对象都使用`content-addressed` 通过 SHA-1 hash 。每个对象只需要保存它所包含的对象的哈希值就行类似指针。
``` text
type object = blob | tree | commit

objects = map<string, object>

def store(object):
    id = sha1(object)
    objects[id] = object

def load(id):
    return objects[id]
```

### Reference
hash 40位是16进制字符串以bytes存储，为了方便表示使用 Reference。References are pointers to commits。reference 是可变的，比如 `master` 总是指向最新的commit in the main branch of development。
``` text
references = map<string, string>

def update_reference(name, id):
    references[name] = id

def read_reference(name):
    return references[name]

def load_reference(name_or_id):
    if name_or_id in references:
        return load(references[name_or_id])
    else:
        return load(name_or_id)
```
Git 需要知道“你当前处于历史中的哪个提交”，这样创建新提交时，才能确定它的父提交是谁。 Git 用一个叫 HEAD 的特殊引用来表示这个位置。你可以回退到 B 然后在其基础上创建新分支 E，HEAD 指向 这个 new-branch, 从而指向 E。
``` text
A ── B ── C ── D   ← main
     └── E          ← new-branch ← HEAD
```

### 仓库
磁盘上，Git 只存储对象和引用，所有的 git command 都可以归结为添加对象，添加或更新引用来修改 commit形成的 DAG。

### 暂存区 Staging area

`git add .` 将修改存入暂存区， `git commit` 只会提交暂存区的改动。当你提交到暂存区又修改工作区后，只要没有 `git add .`， 提交的就还是这次修改之前的版本。