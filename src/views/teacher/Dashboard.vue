<template>
  <div>
    <el-row :gutter="16" style="margin-bottom:20px">
      <el-col :span="6" v-for="c in cards" :key="c.title">
        <div class="stat-card" :style="{ borderTop: `3px solid ${c.color}` }">
          <div>
            <div class="num" :style="{ color: c.color }">{{ c.value }}</div>
            <div class="label">{{ c.title }}</div>
          </div>
          <i :class="c.icon" :style="{ color: c.color, fontSize:'36px', opacity:0.25 }"></i>
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="16">
      <el-col :span="14">
        <el-card shadow="never">
          <div slot="header"><b>我的课程</b></div>
          <el-table :data="courses" size="small">
            <el-table-column prop="name" label="课程名称" />
            <el-table-column prop="class" label="班级" />
            <el-table-column prop="students" label="学生数" width="80" />
            <el-table-column prop="time" label="上课时间" />
            <el-table-column label="状态">
              <template slot-scope="s">
                <el-tag :type="s.row.done ? 'info' : 'success'" size="mini">
                  {{ s.row.done ? '已结课' : '进行中' }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :span="10">
        <el-card shadow="never">
          <div slot="header"><b>待批改作业</b></div>
          <div v-for="h in homework" :key="h.id" class="hw-item">
            <div>
              <div class="hw-name">{{ h.name }}</div>
              <div class="hw-sub">{{ h.course }} · 截止 {{ h.deadline }}</div>
            </div>
            <el-badge :value="h.pending" type="danger">
              <el-button size="mini" type="primary" plain>批改</el-button>
            </el-badge>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: 'TeacherDashboard',
  data() {
    return {
      cards: [
        { title: '我的课程', value: 4, icon: 'el-icon-reading', color: '#409eff' },
        { title: '学生总数', value: 186, icon: 'el-icon-user', color: '#67c23a' },
        { title: '待批作业', value: 23, icon: 'el-icon-edit-outline', color: '#e6a23c' },
        { title: '本月课时', value: 32, icon: 'el-icon-time', color: '#f56c6c' }
      ],
      courses: [
        { name: 'Vue前端开发', class: '计算机2301', students: 42, time: '周一 3-4节', done: false },
        { name: 'Java程序设计', class: '软件2302', students: 38, time: '周三 1-2节', done: false },
        { name: '数据库原理', class: '信息2301', students: 45, time: '周五 5-6节', done: false },
        { name: 'Python基础', class: '计算机2202', students: 40, time: '—', done: true }
      ],
      homework: [
        { id: 1, name: 'Vue组件练习', course: 'Vue前端开发', deadline: '05-10', pending: 12 },
        { id: 2, name: 'SQL综合实验', course: '数据库原理', deadline: '05-12', pending: 8 },
        { id: 3, name: 'Java异常处理', course: 'Java程序设计', deadline: '05-15', pending: 3 }
      ]
    }
  }
}
</script>

<style scoped>
.stat-card {
  background: white; border-radius: 6px; padding: 20px;
  display: flex; justify-content: space-between; align-items: center;
  box-shadow: 0 1px 4px rgba(0,0,0,.06);
}
.num { font-size: 30px; font-weight: bold; }
.label { color: #999; font-size: 13px; margin-top: 4px; }
.hw-item {
  display: flex; justify-content: space-between; align-items: center;
  padding: 12px 0; border-bottom: 1px solid #f0f0f0;
}
.hw-name { font-size: 14px; }
.hw-sub { color: #999; font-size: 12px; margin-top: 3px; }
</style>