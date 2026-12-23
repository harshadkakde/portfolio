import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES,
  FEATURED_PROJECTS,
  JOURNEY_MILESTONES,
  PROFILE,
  SKILL_CONSTELLATION,
  STREAMING_ROWS,
  VIEWER_PROFILES,
} from '../src/data/portfolioData.ts';

const ROOT = process.cwd();

describe('Portfolio Data & Privacy Invariants', () => {
  it('never exposes a phone number in profile data or index.html', () => {
    const dataText = fs.readFileSync(path.join(ROOT, 'src/data/portfolioData.ts'), 'utf8');
    const htmlText = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const phoneRegex = /(?:\+91[\s-]?)?[6-9]\d{9}\b/;

    assert.equal(phoneRegex.test(dataText), false, 'Phone number found in portfolioData.ts');
    assert.equal(phoneRegex.test(htmlText), false, 'Phone number found in index.html');
  });

  it('has valid profile identity and portrait asset on disk', () => {
    assert.equal(PROFILE.name, 'Harshad Kakde');
    assert.ok(PROFILE.email.includes('@'));
    assert.ok(PROFILE.githubUrl.startsWith('https://github.com/'));
    assert.ok(PROFILE.linkedinUrl.startsWith('https://www.linkedin.com/'));

    const portraitPath = path.join(ROOT, 'public', PROFILE.photo.replace(/^\//, ''));
    assert.equal(fs.existsSync(portraitPath), true, `Missing portrait asset: ${portraitPath}`);
  });
});

describe('Netflix Profile Personalization & Streaming Rows', () => {
  it('defines all 5 viewer profiles with valid row and section orders', () => {
    const expectedIds = ['developer', 'ai-explorer', 'recruiter', 'curious-visitor', 'my-universe'];
    assert.deepEqual(
      VIEWER_PROFILES.map((p) => p.id),
      expectedIds
    );

    const validRowIds = new Set(STREAMING_ROWS.map((r) => r.id));
    for (const profile of VIEWER_PROFILES) {
      assert.ok(profile.rowOrder.length > 0);
      for (const rowId of profile.rowOrder) {
        assert.equal(validRowIds.has(rowId), true, `Unknown rowId "${rowId}" in ${profile.id}`);
      }
      assert.equal(profile.sectionOrder.length, 5, `${profile.id} must order all 5 sections`);
    }
  });

  it('links all streaming project cards to real featured projects', () => {
    const projectIds = new Set(FEATURED_PROJECTS.map((p) => p.id));
    for (const row of STREAMING_ROWS) {
      for (const item of row.items) {
        if (item.projectId) {
          assert.equal(
            projectIds.has(item.projectId),
            true,
            `Streaming card ${item.id} references missing project ${item.projectId}`
          );
        }
      }
    }
  });
});

describe('Projects, Skills, Milestones & Certificates Integrity', () => {
  it('includes Grievance IQ, BIST Campus Connect, and 3D Portfolio with valid GitHub URLs', () => {
    const ids = FEATURED_PROJECTS.map((p) => p.id);
    assert.ok(ids.includes('grievance-iq'));
    assert.ok(ids.includes('bist-campus-connect'));
    assert.ok(ids.includes('cinematic-portfolio'));

    for (const project of FEATURED_PROJECTS) {
      assert.ok(project.githubUrl.startsWith('https://github.com/'));
      assert.ok(project.problemSolved.length > 20);
      assert.ok(project.technologies.length > 0);
    }
  });

  it('verifies all 8 certificate PDF files exist on disk and match categories', () => {
    assert.equal(CERTIFICATES.length, 8);
    const validCategories = new Set(CERTIFICATE_CATEGORIES.filter((c) => c !== 'All Certificates'));

    for (const cert of CERTIFICATES) {
      assert.equal(validCategories.has(cert.category), true);
      const pdfFile = path.join(ROOT, 'public', cert.pdfUrl.replace(/^\//, ''));
      assert.equal(fs.existsSync(pdfFile), true, `Missing certificate PDF: ${pdfFile}`);
    }
  });

  it('has non-empty skills and journey milestones', () => {
    assert.ok(SKILL_CONSTELLATION.length >= 7);
    assert.ok(JOURNEY_MILESTONES.length >= 5);
  });
});

describe('Production SEO, Security & Deployment Config', () => {
  it('includes robots.txt, sitemap.xml, and vercel.json security headers', () => {
    assert.equal(fs.existsSync(path.join(ROOT, 'public/robots.txt')), true);
    assert.equal(fs.existsSync(path.join(ROOT, 'public/sitemap.xml')), true);

    const vercelConfig = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
    assert.ok(Array.isArray(vercelConfig.headers) && vercelConfig.headers.length > 0);
  });
});
