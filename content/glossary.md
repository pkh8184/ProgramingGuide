# 용어 정리
> 가이드에 나오는 용어를 짧게 정리한다.

## C# 용어

| 용어 | 뜻 |
|---|---|
| [변수](variable.html) | 데이터를 넣을 수 있는 항목 |
| [자료형](data-type.html) | 변수에 넣을 데이터의 종류 |
| [연산자](operator.html) | 값을 계산하거나 비교하는 기호 |
| [조건문](condition.html) | 조건이 맞을 때만 실행하는 문법 |
| [반복문](loop.html) | 같은 코드를 여러 번 실행하는 문법 |
| [배열](list.html) | 개수가 정해진 데이터 묶음 |
| [리스트](list.html) | 개수를 바꿀 수 있는 데이터 묶음 |
| [인덱스](list.html) | 묶음에서 몇 번째인지 나타내는 숫자. 0부터 시작한다 |
| [함수](method.html) | 코드를 묶어 이름을 붙인 것. 메서드라고도 부른다 |
| [매개변수](method.html) | 함수가 받는 데이터 |
| [오버로드](fn-04.html) | 이름은 같고 받는 값이 다른 함수 |
| [확장 함수](fn-16.html) | 기존 자료형에 추가한 함수 |
| [람다](fn-17.html) | 이름 없이 그 자리에 적는 함수 |
| [콜백](fn-19.html) | 일이 끝나면 실행해 달라고 넘기는 함수 |
| [재귀](fn-27.html) | 함수가 자기 자신을 실행하는 것 |
| [제네릭](fn-28.html) | 자료형을 실행할 때 정하는 문법. `<T>` |
| [튜플](fn-13.html) | 괄호로 묶은 값 여러 개 |
| [리팩터링](fn-29.html) | 결과는 그대로 두고 코드를 정리하는 일 |
| [호출](method.html) | 함수를 실행하는 것 |
| [클래스](class.html) | 변수와 함수를 묶은 설계도 |
| [객체](class.html) | 클래스로 만든 실제 데이터. 게임오브젝트도 객체의 한 종류다 |
| [MonoBehaviour](monobehaviour.html) | 게임오브젝트에 붙일 수 있는 스크립트의 기본 클래스 |
| [상속](monobehaviour.html) | 다른 클래스의 기능을 물려받는 것 |
| [접근 제한자](access.html) | 다른 클래스가 쓸 수 있는지 정하는 것 |
| [속성](inspector.html) | `[SerializeField]`처럼 변수 앞에 붙이는 설정 |
| [using](using.html) | 다른 네임스페이스의 클래스를 쓰겠다고 알리는 줄 |
| [코루틴](dict-using.html) | 중간에 기다렸다가 이어서 실행할 수 있는 함수 |
| [인터페이스](dict-type.html) | 정해진 함수를 만들겠다는 약속 |
| [네임스페이스](namespace.html) | 클래스를 묶어 구분하는 이름 |
| [주석](study-guide.html) | 실행되지 않는 메모. `//` 뒤에 적는다 |

## Unity 용어

| 용어 | 뜻 |
|---|---|
| 장면 (Scene) | 게임의 화면 하나. 게임오브젝트를 배치하는 단위 |
| [게임오브젝트](gameobject.html) | Hierarchy에 보이는 것 하나하나. 플레이어, 적, 카메라 등 |
| [컴포넌트](gameobject.html) | 게임오브젝트에 붙이는 기능 |
| [붙인다](gameobject.html) | 게임오브젝트에 컴포넌트나 스크립트를 추가하는 것 |
| [스크립트](setup.html) | C# 코드를 적은 파일 |
| [프레임](lifecycle.html) | 화면 한 장 |
| [Inspector](inspector.html) | 선택한 게임오브젝트의 설정값을 보여 주는 창 |
| [Collider](collision.html) | 충돌을 감지하는 범위 |
| [트리거](collision.html) | 막지 않고 닿은 것만 알려 주는 충돌 |
| [태그](collision.html) | 게임오브젝트를 구분하는 이름표 |
| [프리팹](prefab.html) | 게임오브젝트를 파일로 저장한 것 |
| [UI](ui-text.html) | 점수, 버튼처럼 화면에 표시되는 정보 |
| [프로퍼티](property.html) | 읽기와 쓰기 권한을 따로 정하는 값 |
| [이벤트](event.html) | 일이 생겼다고 알리는 신호 |
| [싱글턴](sound.html) | 게임 전체에 하나만 두고 어디서나 쓰는 구조 |
| [오브젝트 풀](object-pool.html) | 게임오브젝트를 끄고 켜며 다시 쓰는 방법 |
| [데이터 에셋](scriptable-object.html) | 설정값을 파일로 만든 것 |
| [Anchor](ui-layout.html) | UI의 위치를 잡는 기준점 |
| [커스텀 UI](ui-custom.html) | 필요한 동작을 직접 만든 UI 부품 |
| [Gizmos](editor-inspector.html) | Scene 창에만 보이는 보조선 |
| [Layer](jump.html) | 충돌과 감지 대상을 나누는 구분 |
| [Canvas](ui-text.html) | UI를 담는 게임오브젝트 |

## 게임 용어

| 용어 | 뜻 |
|---|---|
| [코요테 타임](gm-jump.html) | 발판에서 떨어진 직후에도 점프를 받아 주는 짧은 시간 |
| [점프 버퍼](gm-jump.html) | 착지 직전에 누른 점프를 기억하는 것 |
| [히트스톱](gm-knockback.html) | 맞는 순간 게임을 잠깐 멈추는 연출 |
| [탄막](gm-pattern.html) | 정해진 모양으로 많이 쏘는 총알 |
| [페이즈](gm-boss.html) | 보스의 공격 방식이 바뀌는 단계 |
| [웨이브](gm-wave.html) | 한 번에 몰려오는 적의 묶음 |
| [시드](gm-map.html) | 같은 무작위 결과를 다시 만드는 숫자 |
| [패럴랙스](gm-parallax.html) | 배경 층마다 빠르기를 달리해 깊이를 주는 방법 |

## 앱과 성능 용어

| 용어 | 뜻 |
|---|---|
| [APK, AAB](app-build.html) | 안드로이드 앱 파일. 직접 설치용은 APK, 스토어 등록용은 AAB |
| [서명 키](app-build.html) | 앱이 내 것임을 증명하는 파일 |
| [API Level](app-build.html) | 안드로이드 버전을 나타내는 숫자 |
| [권한](app-device.html) | 카메라, 알림처럼 사용자의 허락이 필요한 기능 |
| [SDK](app-release.html) | 광고, 결제 같은 기능을 넣으려고 설치하는 묶음 |
| [프레임](perf-frame.html) | 화면 한 장. 60프레임은 1초에 60장을 그린다 |
| [Profiler](perf-measure.html) | 무엇이 오래 걸리는지 보여 주는 창 |
| [가비지](perf-memory.html) | 다 쓰고 버려진 메모리 |
| [드로우 콜](perf-draw.html) | 그리라는 명령 한 번 |
| [아틀라스](perf-draw.html) | 여러 그림을 합친 한 장 |
| [코어](perf-job.html) | CPU에서 계산을 맡는 부분. 여러 개가 동시에 일한다 |
| [스레드](app-java.html) | 코드가 실행되는 흐름. 게임오브젝트는 기본 스레드에서만 다룬다 |
