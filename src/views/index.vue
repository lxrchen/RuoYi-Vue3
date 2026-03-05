<template>
  <div class="home-page">
    <div class="hero-panel">
      <img :src="bannerImage" alt="主页横幅" class="hero-image" />
      <div class="hero-mask"></div>
      <div class="hero-content">
        <p class="hero-badge">MEDICAL INTELLIGENCE CENTER</p>
        <h1>智境医培数字化实训平台</h1>
        <p>
          面向临床教学、技能训练与考核评估，打造沉浸式、智能化、标准化的一体化医疗教学门户。
        </p>
        <div class="hero-actions">
          <el-button type="primary" size="large">进入工作台</el-button>
          <el-button plain size="large">查看使用指南</el-button>
        </div>
      </div>
    </div>

    <div class="content-grid">
      <section class="card media-card">
        <div class="card-head">
          <span class="card-title">场景展示</span>
        </div>
        <div class="media-box">
          <img :src="contentImage" alt="场景内容" class="content-image" />
        </div>
      </section>

      <section class="card intro-card">
        <div class="card-head">
          <span class="card-title">项目概况</span>
        </div>
        <h3>融合 VR、医学知识体系与 AI 辅助能力</h3>
        <p>
          智境医培项目聚焦数字化医疗人才培养场景，通过 3D 建模、沉浸式交互与标准化临床流程，
          为院校与医疗机构提供高可用的教学实训平台，提升教学效率与临床能力转化质量。
        </p>
        <div class="feature-list">
          <div class="feature-item">
            <strong>沉浸训练</strong>
            <span>高还原虚拟诊疗环境</span>
          </div>
          <div class="feature-item">
            <strong>智能辅学</strong>
            <span>AI 讲解与学习建议</span>
          </div>
          <div class="feature-item">
            <strong>过程评估</strong>
            <span>关键动作与结果量化</span>
          </div>
          <div class="feature-item">
            <strong>统一管理</strong>
            <span>教学、训练、考核一体化</span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import bannerImage from './59e085ed38254e6791a4251b7913e0afershidabg.CyZ5B5bA.jpg'
import contentImage from './1.png'
</script>

<style scoped lang="scss">
.home-page {
  --med-blue-1: #07245d;
  --med-blue-2: #0a3b96;
  --med-blue-3: #1177e8;
  --med-cyan: #4de1ff;
  position: relative;
  min-height: calc(100vh - 84px);
  padding: 22px;
  overflow: hidden;
  background:
    radial-gradient(120% 85% at 50% -8%, rgba(255, 255, 255, 0.86), rgba(255, 255, 255, 0) 60%),
    radial-gradient(90% 75% at 10% 92%, rgba(173, 219, 255, 0.42), transparent 65%),
    radial-gradient(95% 80% at 92% 18%, rgba(161, 223, 255, 0.38), transparent 66%),
    linear-gradient(160deg, #e8f4ff 0%, #d9edff 45%, #c8e4ff 100%);
}

.home-page::before,
.home-page::after {
  content: "";
  position: absolute;
  pointer-events: none;
}

.home-page::before {
  inset: 0;
  background:
    radial-gradient(circle at 14% 24%, rgba(255, 255, 255, 0.34) 0 8%, transparent 9%),
    radial-gradient(circle at 88% 26%, rgba(255, 255, 255, 0.28) 0 6%, transparent 7%),
    radial-gradient(circle at 78% 74%, rgba(255, 255, 255, 0.2) 0 10%, transparent 11%),
    radial-gradient(circle at 26% 82%, rgba(255, 255, 255, 0.18) 0 12%, transparent 13%);
  opacity: 0.9;
}

.home-page::after {
  left: -10%;
  right: -10%;
  bottom: -120px;
  height: 260px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.55);
}

.hero-panel,
.card {
  position: relative;
  z-index: 2;
  border: 1px solid rgba(148, 225, 255, 0.58);
  border-radius: 20px;
  background: linear-gradient(160deg, rgba(244, 250, 255, 0.96), rgba(227, 243, 255, 0.92));
  box-shadow:
    0 20px 46px rgba(2, 18, 44, 0.22),
    inset 0 0 0 1px rgba(77, 225, 255, 0.2);
  overflow: hidden;
  backdrop-filter: blur(8px);
}

.hero-panel {
  min-height: 280px;
  margin-bottom: 22px;
}

.hero-panel::before,
.card::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #4de1ff, #0f87ff 55%, #4de1ff);
}

.hero-image {
  width: 100%;
  height: 100%;
  min-height: 280px;
  object-fit: cover;
}

.hero-mask {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(100deg, rgba(9, 42, 100, 0.56) 15%, rgba(13, 85, 175, 0.3) 55%, rgba(255, 255, 255, 0.08) 100%);
}

.hero-content {
  position: absolute;
  left: 44px;
  top: 50%;
  transform: translateY(-50%);
  max-width: 620px;
  color: #f2f9ff;
}

.hero-badge {
  display: inline-block;
  margin: 0 0 14px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid rgba(179, 231, 255, 0.78);
  background: rgba(8, 58, 129, 0.36);
  font-size: 11px;
  letter-spacing: 1.2px;
}

.hero-content h1 {
  margin: 0;
  font-size: 36px;
  font-weight: 700;
  line-height: 1.28;
}

.hero-content p {
  margin: 14px 0 0;
  color: rgba(232, 247, 255, 0.95);
  line-height: 1.8;
  font-size: 15px;
}

.hero-actions {
  margin-top: 20px;
  display: flex;
  gap: 12px;
}

.hero-actions :deep(.el-button--primary) {
  border: none;
  background: linear-gradient(135deg, var(--med-blue-2), var(--med-blue-3), #35c5ff);
  box-shadow: 0 12px 24px rgba(7, 56, 124, 0.32);
}

.hero-actions :deep(.el-button.is-plain) {
  border-color: rgba(181, 228, 255, 0.82);
  color: #ecf7ff;
  background: rgba(7, 57, 130, 0.25);
}

.content-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(320px, 1fr) minmax(320px, 1fr);
  gap: 22px;
}

.card {
  padding: 22px;
}

.card-head {
  margin-bottom: 16px;
}

.card-title {
  font-size: 18px;
  font-weight: 700;
  color: #0f3e74;
}

.media-box {
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(136, 202, 240, 0.56);
  box-shadow: 0 8px 18px rgba(24, 88, 160, 0.18);
}

.content-image {
  display: block;
  width: 100%;
  min-height: 280px;
  object-fit: cover;
}

.intro-card h3 {
  margin: 0;
  color: #1c5d96;
  font-size: 20px;
  line-height: 1.45;
}

.intro-card p {
  margin: 14px 0 0;
  color: #3a6695;
  line-height: 1.9;
  font-size: 14px;
}

.feature-list {
  margin-top: 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.feature-item {
  padding: 12px 14px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.66);
  border: 1px solid rgba(173, 214, 241, 0.58);
}

.feature-item strong {
  display: block;
  font-size: 14px;
  color: #124f8e;
}

.feature-item span {
  display: block;
  margin-top: 6px;
  font-size: 12px;
  color: #56769a;
}

@media (max-width: 1100px) {
  .hero-content {
    left: 28px;
    right: 28px;
    max-width: none;
  }

  .hero-content h1 {
    font-size: 30px;
  }

  .content-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .home-page {
    padding: 14px;
  }

  .hero-panel {
    min-height: 240px;
    margin-bottom: 16px;
  }

  .hero-image {
    min-height: 240px;
  }

  .hero-content {
    left: 18px;
    right: 18px;
  }

  .hero-content h1 {
    font-size: 24px;
  }

  .hero-content p {
    font-size: 13px;
    line-height: 1.7;
  }

  .hero-actions {
    flex-wrap: wrap;
    gap: 10px;
  }

  .hero-actions :deep(.el-button) {
    min-width: 132px;
  }

  .card {
    padding: 16px;
    border-radius: 16px;
  }

  .card-title {
    font-size: 17px;
  }

  .intro-card h3 {
    font-size: 18px;
  }

  .feature-list {
    grid-template-columns: 1fr;
  }
}
</style>
