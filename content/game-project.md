# 1단계: 프로젝트 준비
> 게임용 프로젝트와 화면을 준비한다.

## 프로젝트 만들기

1. Unity Hub에서 **New project**를 누른다.
2. 버전은 **6000.2.7f2**, 템플릿은 **Universal 2D**를 고른다.
3. 이름을 `CoinRush`로 적고 만든다.

## 폴더 만들기

Project 창의 `Assets`를 오른쪽 클릭하고 **Create > Folder**로 두 개를 만든다.

- `Scripts`: 코드 파일
- `Prefabs`: 프리팹

**Add Component > New script**로 만든 스크립트는 `Assets`에 생긴다. 만든 뒤 `Scripts` 폴더로 끌어다 옮긴다.

## 화면 설정

1. Hierarchy에서 **Main Camera**를 선택한다.
2. Position이 X `0`, Y `0`, Z `-10`인지 확인한다.
3. Camera 컴포넌트의 Projection > **Size**를 `5`로 맞춘다.
4. Environment > **Background**에서 어두운 색을 고른다.
5. Game 창 위쪽의 화면 비율을 **16:9 Aspect**로 바꾼다.

이 설정에서 보이는 범위는 가로 약 -8.9 ~ 8.9, 세로 -5 ~ 5다. 뒤에서 위치를 정할 때 이 숫자를 쓴다.

## 확인

- [ ] ▶를 눌렀을 때 어두운 빈 화면이 보인다.
- [ ] Console에 빨간 오류가 없다.
- [ ] `Ctrl + S`로 장면을 저장했다.
