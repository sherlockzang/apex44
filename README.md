# APEX 44

[打开模拟器](https://sherlockzang.github.io/apex44/)

选择分站和车手，拖动时间轴，设定进站圈与轮胎，再运行模拟。想跑长距离，可以将后续进站改为直跑到底。策略实验室支持保存方案，平行赛季可以比较积分变化。右上角可切换浅色与深色模式。

## 数据与假设

网页版按需从 [OpenF1](https://openf1.org/docs/) 读取历史计时、进站、气象与成绩。首次进入平行赛季会逐站读取正赛及冲刺赛成绩。遇到限流请稍后重试。本站在浏览器中缓存比赛数据，并将策略和显示偏好保存在本机。清除站点数据会移除存档。

地图按赛道轮廓和分段计时估算位置。策略模型使用历史表现估计胎耗和进站损失，无法还原车队内部数据。模拟仅供探索，详见“模型与回测”。

## 本地运行

在仓库根目录运行 `python3 -m http.server 8000`，访问 http://localhost:8000/ 。无需构建。比赛数据需要联网读取。

Independent, unofficial fan project. Not associated with Formula 1, the FIA or any team. All trademarks belong to their respective owners.
