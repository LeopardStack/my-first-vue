<template>
  <div>
    <!-- 统计卡片 -->
    <el-row :gutter="16" style="margin-bottom:20px">
      <el-col :span="6" v-for="card in statCards" :key="card.title">
        <div class="stat-card" :style="{ borderTop: `3px solid ${card.color}` }">
          <div class="stat-info">
            <div class="stat-num" :style="{ color: card.color }">{{ card.value }}</div>
            <div class="stat-title">{{ card.title }}</div>
          </div>
          <i :class="card.icon" :style="{ color: card.color, fontSize: '40px', opacity: 0.3 }"></i>
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="16">
      <!-- 最新用户 -->
      <el-col :span="14">
        <el-card shadow="never">
          <div slot="header"><b>最新注册用户</b></div>
          <el-table :data="recentUsers" size="small">
            <el-table-column prop="name" label="姓名" />
            <el-table-column prop="role" label="角色">
              <template slot-scope="s">
                <el-tag :type="roleTag(s.row.role)" size="mini">{{ roleLabel(s.row.role) }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="dept" label="部门/班级" />
            <el-table-column prop="time" label="注册时间" />
            <el-table-column label="状态">
              <template><el-tag type="success" size="mini">正常</el-tag></template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>

      <!-- 公告 -->
      <el-col :span="10">
        <el-card shadow="never">
          <div slot="header">
            <b>系统公告</b>
            <el-button style="float:right" type="text">+ 发布</el-button>
          </div>
          <div v-for="n in notices" :key="n.id" class="notice-item">
            <el-tag type="danger" size="mini">{{ n.tag }}</el-tag>
            <span class="notice-text">{{ n.text }}</span>
            <span class="notice-time">{{ n.time }}</span>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: 'AdminDashboard',
  data() {
    return {
      statCards: [
        { title: '学生总数', value: 1280, icon: 'el-icon-user', color: '#409eff' },
        { title: '教师总数', value: 86, icon: 'el-icon-s-custom', color: '#67c23a' },
        { title: '课程总数', value: 124, icon: 'el-icon-reading', color: '#e6a23c' },
        { title: '本月新增', value: 37, icon: 'el-icon-trend-charts', color: '#f56c6c' }
      ],
      recentUsers: [
        { name: '张小明', role: 'student', dept: '计算机2301班', time: '2026-05-06' },
        { name: '李梅', role: 'teacher', dept: '计算机学院', time: '2026-05-05' },
        { name: '王强', role: 'student', dept: '软件2302班', time: '2026-05-04' },
        { name: '赵丽', role: 'teacher', dept: '数学学院', time: '2026-05-03' },
        { name: '陈浩', role: 'student', dept: '信息2301班', time: '2026-05-02' }
      ],
      notices: [
        { id: 1, tag: '紧急', text: '2026年春季学期选课截止通知', time: '05-06' },
        { id: 2, tag: '通知', text: '期末考试安排已发布，请查收', time: '05-05' },
        { id: 3, tag: '通知', text: '系统将于本周日凌晨维护', time: '05-04' },
        { id: 4, tag: '公告', text: '五四青年节活动报名开始', time: '05-03' }
      ]
    }
  },
  methods: {
    roleTag(r) { return { admin: '', teacher: 'success', student: 'info' }[r] },
    roleLabel(r) { return { admin: '管理员', teacher: '教师', student: '学生' }[r] }
  }
}
</script>

<style scoped>
.stat-card {
  background: white;
  border-radius: 6px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 1px 4px rgba(0,0,0,.06);
}
.stat-num { font-size: 32px; font-weight: bold; }
.stat-title { color: #999; font-size: 13px; margin-top: 4px; }
.notice-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
}
.notice-text { flex: 1; font-size: 13px; }
.notice-time { color: #bbb; font-size: 12px; }
</style>